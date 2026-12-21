import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToReadableStream } from "react-dom/server";
import { bundle } from "./helpers.mjs";

const { CompanyCredentials } = await bundle("components/content/Credentials.tsx", {
  "@/lib/content/source.mjs": 'export const contentSource = () => "payload";',
  "@/lib/content/reader": 'export const credentials = (lang) => globalThis.__bmCredentialFixture(lang);',
});

for (const lang of ["en","sw"]) {
  test(`home sends localized credentials access before Studio responds (${lang})`, {timeout:4000}, async () => {
    let resolve;
    const read = new Promise(done => { resolve = done; });
    let calls = 0;
    globalThis.__bmCredentialFixture = locale => {
      assert.equal(locale, lang);
      calls++;
      return read;
    };
    const stream = await renderToReadableStream(createElement("main", null,
      createElement(CompanyCredentials, {lang, stream:true}), "End of home"));
    const reader = stream.getReader();
    const decode = new TextDecoder();
    const first = decode.decode((await reader.read()).value);
    assert(first.includes(`href="/about?lang=${lang}#credentials"`));
    assert(first.includes("End of home"));
    assert(!first.includes("temporarily unavailable"));
    resolve({available:true,records:[{slug:"record",title:"Approved credential"}]});
    let remaining = "";
    for (;;) {
      const part = await reader.read();
      if (part.done) break;
      remaining += decode.decode(part.value);
    }
    assert(remaining.includes("Approved credential"));
    assert.equal(calls, 1);
  });

  test(`About renders inline and withdrawn records are gone on next read (${lang})`, async () => {
    const records = [{slug:"example", title:"Approved credential"}];
    globalThis.__bmCredentialFixture = () => ({available:true,records});
    const render = async () => {
      const stream = await renderToReadableStream(createElement(CompanyCredentials, {lang}));
      await stream.allReady;
      return new Response(stream).text();
    };
    const html = await render();
    assert(html.includes("Approved credential") && !html.includes("/about?"));
    records.length = 0;
    const empty = await render();
    assert(!empty.includes("Approved credential"));
    assert(empty.includes(lang==="sw"?"Hakuna rekodi":"No credential record"));
  });
}
