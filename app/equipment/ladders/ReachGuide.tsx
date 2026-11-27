/** Native radio interaction: the explanation and controls work without JavaScript. */
export function ReachGuide({ sw }: { sw: boolean }) {
  return (
    <div className="la-reach-guide">
      <fieldset>
        <legend>{sw ? "Angalia mambo matatu" : "Look at the whole task"}</legend>
        <input type="radio" name="ladder-planning" id="la-task" defaultChecked />
        <label htmlFor="la-task">{sw ? "Sehemu ya kufikia" : "The reach"}</label>
        <input type="radio" name="ladder-planning" id="la-load" />
        <label htmlFor="la-load">{sw ? "Uzito wa jumla" : "The load"}</label>
        <input type="radio" name="ladder-planning" id="la-ground" />
        <label htmlFor="la-ground">{sw ? "Mahali pa kusimama" : "The setup"}</label>
      </fieldset>
      <div className="la-reach-layout">
        <svg className="la-reach-scene" viewBox="0 0 760 430" aria-hidden="true">
          <defs>
            <linearGradient id="la-wall" x2="0" y2="1"><stop stopColor="#e8e4d5"/><stop offset="1" stopColor="#faf7ed"/></linearGradient>
            <linearGradient id="la-metal"><stop stopColor="#b7c5c0"/><stop offset=".5" stopColor="#f9fcf6"/><stop offset="1" stopColor="#7d938a"/></linearGradient>
          </defs>
          <path d="M45 365V60Q45 35 70 35H680V365" fill="url(#la-wall)" stroke="#bec9bb"/>
          <path d="M65 366H700L744 415H15Z" fill="#dbe0d4"/>
          <path d="M540 365V130Q540 95 580 95H630V365" fill="#d0dbd0"/>
          <path d="M580 95V365M540 220H630" fill="none" stroke="#a7b9ac"/>
          <path d="M120 365V105H235V365M120 235H235" fill="none" stroke="#b2bfb2" strokeWidth="2"/>
          <g className="la-reach-ladder" fill="none" stroke="url(#la-metal)" strokeWidth="12" strokeLinejoin="round">
            <path d="M285 365 355 135 430 365M355 135 393 128 478 365"/>
            {[175,215,255,295,335].map((y,i)=><path key={y} d={`M${344-i*12} ${y}H${367+i*13}`} strokeWidth="8"/>)}
            <path d="M315 270 455 270" stroke="#7a9186" strokeWidth="4"/>
          </g>
          <path d="M277 367H294M422 367H438M470 367H486" stroke="#2c4b42" strokeWidth="9"/>
          <g className="la-guide-reach">
            <path d="M510 362V95M500 95H520M500 362H520" stroke="#b29461" strokeWidth="2" fill="none" strokeDasharray="5 6"/>
            <circle cx="510" cy="95" r="16" fill="#d9bc88"/>
            <circle cx="510" cy="95" r="5" fill="#294e43"/>
            <path d="M526 95H650" stroke="#b29461" strokeWidth="2"/>
          </g>
          <g className="la-guide-load">
            <rect x="146" y="316" width="80" height="48" rx="6" fill="#708b7b"/>
            <path d="M171 315V305H199V315" fill="none" stroke="#3a5f4d" strokeWidth="5"/>
            <path d="M155 340H217" stroke="#b8c8b2" strokeWidth="3"/>
          </g>
          <g className="la-guide-ground" fill="none" stroke="#5e8f81" strokeWidth="3">
            <ellipse cx="384" cy="369" rx="133" ry="18"/>
            <path d="M250 390H515" strokeDasharray="8 7"/>
          </g>
        </svg>
        <div className="la-reach-copy" aria-live="polite">
          <div className="la-panel la-panel-task"><p className="la-kicker">{sw ? "ANZA NA KAZI" : "START WITH THE TASK"}</p><h3>{sw ? "Unahitaji kufikia wapi?" : "What do you need to reach?"}</h3><p>{sw ? "Tuambie sehemu ya kufanyia kazi. Urefu wa ngazi na urefu wa kufanya kazi ni vitu tofauti; idadi ya hatua pekee haitoshi." : "Describe the point you need to access. Ladder length and working reach are different; step count alone is not enough."}</p></div>
          <div className="la-panel la-panel-load"><p className="la-kicker">{sw ? "HESABU KILA KITU" : "COUNT EVERYTHING YOU CARRY"}</p><h3>{sw ? "Mtu, zana na vifaa." : "You. Your tools. Your materials."}</h3><p>{sw ? "Linganisha uzito wote na kiwango kilichoandikwa na mtengenezaji kwa modeli husika. Hatukadirii uwezo kwa kuangalia umbo la ngazi." : "Check the combined load against the manufacturer’s marked rating for the exact model. Appearance is not a load rating."}</p></div>
          <div className="la-panel la-panel-ground"><p className="la-kicker">{sw ? "PANGA MAZINGIRA" : "PLAN THE POSITION"}</p><h3>{sw ? "Msingi imara. Nafasi ya kutosha." : "Firm ground. Room to work."}</h3><p>{sw ? "Hakiki sakafu, kufunga kwa viungio, nafasi, muda wa kazi na usafiri. Kazi fulani zinahitaji jukwaa au njia nyingine ya kufikia juu." : "Consider the floor, locking mechanisms, clearance, task duration and transport. Some tasks need a platform or another access method."}</p></div>
        </div>
      </div>
      <p className="la-caption">{sw ? "Mfano wa kupanga uchaguzi, si maelekezo ya mpangilio au urefu salama. Fuata mwongozo wa modeli." : "A selection concept, not a setup instruction or a safe-height calculation. Follow the model’s instructions."}</p>
    </div>
  );
}
