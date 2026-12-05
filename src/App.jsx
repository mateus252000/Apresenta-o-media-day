import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, signInWithCustomToken, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, doc, onSnapshot } from 'firebase/firestore';

// Configuração de armazenamento persistente para recuperação do monograma salvo
const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : null;
const app = firebaseConfig ? initializeApp(firebaseConfig) : null;
const auth = app ? getAuth(app) : null;
const db = app ? getFirestore(app) : null;
const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

// ============================================================================
// COMPONENTES OFICIAIS DA MARCA FOTO ESPORTES
// ============================================================================

/**
 * Monograma Oficial "FE" da Foto Esportes (utilizado no avatar do cabeçalho).
 */
function FotoEsportesMonogram({ customSrc, className = "w-full h-full object-contain" }) {
  if (customSrc) {
    return (
      <img
        src={customSrc}
        alt="Monograma Oficial Foto Esportes"
        className={`${className} select-none pointer-events-none`}
      />
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 84 60"
      fill="none"
      className={`${className} select-none pointer-events-none`}
      aria-label="Monograma Foto Esportes"
    >
      <path
        d="M23.03900 0.93750 C16.60000 1.00951 11.07600 5.54449 9.75200 11.84549 L0.00000 58.24750 C6.09500 59.52850 12.07500 55.62650 13.35600 49.53149 L18.86501 23.31851 C20.27700 16.59949 26.19000 11.77951 33.05600 11.75250 L71.04800 11.60150 C77.26100 11.57651 82.26399 6.49350 82.18901 0.28050 L23.03900 0.93750 Z"
        fill="#F8F7FA"
      />
      <path
        d="M67.16220 21.67841 L67.14420 20.14240 L38.60320 20.48642 C33.38420 20.54941 28.98920 24.16141 27.91620 29.26941 L27.52220 31.14340 L58.28419 30.77341 C63.23920 30.71341 67.22121 26.63339 67.16220 21.67841 Z"
        fill="#F8F7FA"
      />
      <path
        d="M21.95800 49.27930 L21.40800 51.89630 L67.16800 51.34531 C73.39600 51.26929 78.38300 46.16031 78.30800 39.93231 L32.66300 40.48230 C27.47500 40.54529 23.02500 44.20129 21.95800 49.27930 Z"
        fill="#7C3AED"
      />
    </svg>
  );
}

/**
 * Logo Completa Oficial FOTO ESPORTES importada diretamente do vetor original.
 */
function FotoEsportesFullLogo({ className = "w-full max-w-[310px] h-auto" }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 411.452805 62.662079"
      role="img"
      aria-label="Foto Esportes"
      fill="currentColor"
      fillRule="nonzero"
      className={`block h-auto w-full text-[#F8F7FA] select-none pointer-events-none ${className}`}
    >
      <path d="M121.15860 51.82608 L103.04559 51.82608 L102.02560 56.07208 L123.53860 56.07208 L121.93559 62.66208 L90.22560 62.66208 L97.02361 34.36209 L128.73360 34.36209 L127.17960 40.95209 L105.61960 40.95209 L104.59959 45.19708 L122.76160 45.19708 L121.15860 51.82608 Z" />
      <path d="M126.84100 56.43570 L127.37500 54.17169 L137.57300 54.17169 L137.37900 54.93970 C137.31300 55.23669 137.39500 55.49869 137.62100 55.72769 C137.84700 55.95670 138.13901 56.07169 138.49501 56.07169 L150.68401 56.07169 C150.94301 56.07169 151.17801 55.99670 151.38901 55.84970 C151.59801 55.70270 151.73601 55.51871 151.80101 55.30371 L152.48201 52.47369 C152.54500 52.17670 152.46501 51.91571 152.23801 51.68570 C152.01201 51.45670 151.72000 51.34171 151.36400 51.34171 L135.63000 51.34171 C134.65900 51.34171 133.75301 51.16769 132.91101 50.81671 C132.06900 50.46671 131.37300 50.00769 130.82300 49.44171 C130.27200 48.87570 129.87601 48.21570 129.63301 47.46069 C129.39000 46.70670 129.36600 45.92471 129.56000 45.11670 L131.11400 38.52670 C131.40601 37.31369 132.12601 36.31769 133.27501 35.53470 C134.42400 34.75369 135.74400 34.36270 137.23300 34.36270 L159.66800 34.36270 C160.63901 34.36270 161.54500 34.53769 162.38701 34.88870 C163.22900 35.23871 163.92400 35.69669 164.47600 36.26270 C165.02501 36.82870 165.43001 37.48270 165.68901 38.22269 C165.94800 38.96570 165.98100 39.73871 165.78700 40.54871 L165.20399 42.85269 L155.00600 42.85269 L155.20000 42.08469 C155.26500 41.78769 155.18401 41.52371 154.95801 41.29669 C154.73100 41.06671 154.44000 40.95270 154.08400 40.95270 L141.65201 40.95270 C141.06900 40.95270 140.69701 41.20871 140.53500 41.72070 L140.00101 44.06470 C139.93600 44.36169 140.01700 44.62469 140.24400 44.85370 C140.47000 45.08371 140.76100 45.19669 141.11800 45.19669 L153.98601 45.19669 L156.36501 45.19669 L157.28900 45.23770 C158.22800 45.29071 159.07701 45.50070 159.83800 45.86469 C160.59900 46.22769 161.23801 46.69269 161.75600 47.25769 C162.27299 47.82471 162.64601 48.46570 162.87300 49.17770 C163.09900 49.89270 163.11601 50.64069 162.92201 51.42169 L161.22200 58.49771 C160.93001 59.70969 160.21001 60.70770 159.06100 61.48969 C157.91200 62.27069 156.59200 62.66171 155.10300 62.66171 L132.91101 62.66171 C131.94000 62.66171 131.03300 62.48669 130.19200 62.13470 C129.34900 61.78671 128.65300 61.32669 128.10400 60.76169 C127.55301 60.19470 127.15601 59.53571 126.91400 58.77969 C126.67101 58.02670 126.64700 57.24371 126.84100 56.43570 Z" />
      <path d="M199.58501 47.82498 C199.77901 47.68997 199.90800 47.51498 199.97401 47.29898 L201.23601 42.08499 C201.30101 41.78799 201.21901 41.52399 200.99300 41.29599 C200.76601 41.06598 200.47502 40.95297 200.11900 40.95297 L182.24901 40.95297 L180.54802 48.02597 L198.90501 48.02597 C199.16402 48.02597 199.39101 47.95898 199.58501 47.82498 Z M203.76100 54.65698 L178.94600 54.65698 L177.05301 62.66199 L166.27200 62.66199 L173.07100 34.36298 L207.20900 34.36298 C207.98601 34.36298 208.70601 34.49799 209.37001 34.76697 C210.03300 35.03598 210.59102 35.40698 211.04500 35.87897 C211.49800 36.35098 211.83000 36.88199 212.04100 37.47598 C212.25002 38.06799 212.27501 38.68900 212.11302 39.33499 L209.34599 50.85699 C209.08702 51.96198 208.43001 52.87097 207.37801 53.58597 C206.32701 54.29999 205.12102 54.65698 203.76100 54.65698 Z" />
      <path d="M223.62190 55.70779 C223.84792 55.94980 224.13890 56.07181 224.49590 56.07181 L238.04491 56.07181 C238.62691 56.07181 238.99892 55.81580 239.16090 55.30380 L242.31691 42.08481 C242.38191 41.78778 242.29991 41.52380 242.07491 41.29678 C241.84792 41.06680 241.55690 40.95279 241.20091 40.95279 L227.65190 40.95279 C227.39290 40.95279 227.15791 41.02579 226.94789 41.17380 C226.73689 41.32278 226.59889 41.50378 226.53490 41.72079 L223.37889 54.93979 C223.31389 55.23679 223.39391 55.49280 223.62190 55.70779 Z M247.46489 34.36279 C248.33891 34.36279 249.15590 34.51779 249.91692 34.82779 C250.67790 35.13779 251.31691 35.55481 251.83492 36.08078 C252.35289 36.60580 252.72490 37.20578 252.95290 37.87979 C253.17790 38.55380 253.19490 39.25378 253.00090 39.98178 L248.48491 58.86179 C248.22490 59.99380 247.56990 60.90878 246.51790 61.60980 C245.46489 62.31079 244.25890 62.66180 242.89989 62.66180 L218.23091 62.66180 C217.32390 62.66180 216.49089 62.50681 215.72990 62.19580 C214.96892 61.88678 214.33791 61.46878 213.83690 60.94278 C213.33492 60.41779 212.96892 59.81079 212.74391 59.12378 C212.51689 58.43781 212.48491 57.72980 212.64690 57.00180 L217.21190 38.16278 C217.47090 37.03079 218.11690 36.11380 219.15392 35.41278 C220.18889 34.71280 221.38789 34.36279 222.74791 34.36279 L247.46489 34.36279 Z" />
      <path d="M286.26430 47.82498 C286.45830 47.68997 286.58830 47.51498 286.65230 47.29898 L287.86729 42.08499 C287.93230 41.78799 287.85829 41.52399 287.64830 41.29599 C287.43730 41.06598 287.15529 40.95297 286.79930 40.95297 L268.88029 40.95297 L267.17931 48.02597 L285.53630 48.02597 C285.79530 48.02597 286.03731 47.95898 286.26430 47.82498 Z M278.05730 54.65698 L265.62730 54.65698 L263.68431 62.66199 L253.48631 62.66199 L260.28529 34.36298 L293.01530 34.36298 C293.92030 34.36298 294.75429 34.51797 295.51530 34.82797 C296.27629 35.13699 296.90630 35.55499 297.40929 36.08099 C297.91029 36.60498 298.27528 37.20599 298.50230 37.87997 C298.72731 38.55298 298.76131 39.25299 298.59929 39.98099 L295.97731 50.85699 C295.71831 51.96198 295.07030 52.87097 294.03429 53.58597 C292.99831 54.29999 291.80031 54.65698 290.44029 54.65698 L288.25630 54.65698 L292.57729 62.66199 L282.37929 62.66199 L278.05730 54.65698 Z" />
      <path d="M300.78291 40.95261 L302.38490 34.36261 L337.05791 34.36261 L335.45592 40.95261 L324.14091 40.95261 L318.89592 62.66162 L307.58192 62.66162 L312.77690 40.95261 L300.78291 40.95261 Z" />
      <path d="M366.63042 51.82608 L348.51842 51.82608 L347.49742 56.07208 L369.01042 56.07208 L367.40742 62.66208 L335.69740 62.66208 L342.49641 34.36209 L374.20641 34.36209 L372.65242 40.95209 L351.09142 40.95209 L350.07143 45.19708 L368.23341 45.19708 L366.63042 51.82608 Z" />
      <path d="M372.31279 56.43570 L372.84779 54.17169 L383.04579 54.17169 L382.85179 54.93970 C382.78578 55.23669 382.86678 55.49869 383.09380 55.72769 C383.32079 55.95670 383.61180 56.07169 383.96779 56.07169 L396.15678 56.07169 C396.41579 56.07169 396.64980 55.99670 396.86079 55.84970 C397.07079 55.70270 397.20778 55.51871 397.27379 55.30371 L397.95378 52.47369 C398.01778 52.17670 397.93678 51.91571 397.71080 51.68570 C397.48378 51.45670 397.19279 51.34171 396.83678 51.34171 L381.10280 51.34171 C380.13179 51.34171 379.22478 51.16769 378.38380 50.81671 C377.54079 50.46671 376.84578 50.00769 376.29478 49.44171 C375.74480 48.87570 375.34779 48.21570 375.10579 47.46069 C374.86278 46.70670 374.83778 45.92471 375.03279 45.11670 L376.58678 38.52670 C376.87779 37.31369 377.59779 36.31769 378.74779 35.53470 C379.89680 34.75369 381.21581 34.36270 382.70479 34.36270 L405.13979 34.36270 C406.11079 34.36270 407.01781 34.53769 407.85979 34.88870 C408.70079 35.23871 409.39677 35.69669 409.94780 36.26270 C410.49779 36.82870 410.90279 37.48270 411.16179 38.22269 C411.42079 38.96570 411.45280 39.73871 411.25877 40.54871 L410.67580 42.85269 L400.47780 42.85269 L400.67180 42.08469 C400.73680 41.78769 400.65678 41.52371 400.42979 41.29669 C400.20378 41.06671 399.91179 40.95270 399.55580 40.95270 L387.12379 40.95270 C386.54079 40.95270 386.16978 41.20871 386.00780 41.72070 L385.47380 44.06470 C385.40779 44.36169 385.48979 44.62469 385.71581 44.85370 C385.94279 45.08371 386.23378 45.19669 386.58980 45.19669 L399.45879 45.19669 L401.83778 45.19669 L402.76079 45.23770 C403.69978 45.29071 404.54979 45.50070 405.31078 45.86469 C406.07079 46.22769 406.71080 46.69269 407.22881 47.25769 C407.74577 47.82471 408.11879 48.46570 408.34480 49.17770 C408.57179 49.89270 408.58879 50.64069 408.39378 51.42169 L406.69380 58.49771 C406.40279 59.70969 405.68279 60.70770 404.53380 61.48969 C403.38377 62.27069 402.06480 62.66171 400.57478 62.66171 L378.38380 62.66171 C377.41280 62.66171 376.50578 62.48669 375.66380 62.13470 C374.82179 61.78671 374.12578 61.32669 373.57579 60.76169 C373.02480 60.19470 372.62880 59.53571 372.38680 58.77969 C372.14278 58.02670 372.11879 57.24371 372.31279 56.43570 Z" />
      <path d="M129.16090 17.46500 L111.04790 17.46500 L108.42491 28.29999 L98.22791 28.29999 L105.02591 -0.00000 L136.73590 -0.00000 L135.18190 6.59000 L113.62190 6.59000 L112.60190 10.83499 L130.76390 10.83499 L129.16090 17.46500 Z" />
      <path d="M146.49721 21.34558 C146.72321 21.58859 147.01421 21.70959 147.37120 21.70959 L160.92021 21.70959 C161.50221 21.70959 161.87421 21.45358 162.03621 20.94159 L165.19321 7.72260 C165.25720 7.42657 165.17621 7.16257 164.95021 6.93457 C164.72321 6.70557 164.43221 6.59058 164.07620 6.59058 L150.52821 6.59058 C150.26820 6.59058 150.03421 6.66559 149.82321 6.81259 C149.61320 6.96057 149.47621 7.14258 149.41121 7.35858 L146.25421 20.57758 C146.18921 20.87457 146.27020 21.13159 146.49721 21.34558 Z M170.34120 0.00058 C171.21420 0.00058 172.03120 0.15659 172.79321 0.46558 C173.55321 0.77658 174.19321 1.19357 174.71121 1.71858 C175.22821 2.24458 175.60121 2.84457 175.82820 3.51758 C176.05421 4.19257 176.07121 4.89258 175.87621 5.62057 L171.36021 24.49957 C171.10121 25.63159 170.44521 26.54758 169.39320 27.24759 C168.34120 27.95059 167.13622 28.29959 165.77620 28.29959 L141.10721 28.29959 C140.20021 28.29959 139.36621 28.14459 138.60620 27.83557 C137.84520 27.52457 137.21420 27.10757 136.71220 26.58157 C136.21021 26.05557 135.84621 25.44958 135.62021 24.76157 C135.39221 24.07559 135.36021 23.36758 135.52220 22.63959 L140.08720 3.80058 C140.34621 2.66858 140.99321 1.75359 142.02921 1.05157 C143.06520 0.35059 144.26321 0.00058 145.62321 0.00058 L170.34120 0.00058 Z" />
      <path d="M178.06120 6.59030 L179.66420 0.00031 L214.33620 0.00031 L212.73421 6.59030 L201.41920 6.59030 L196.17421 28.29932 L184.85921 28.29932 L190.05519 6.59030 L178.06120 6.59030 Z" />
      <path d="M224.04781 21.34558 C224.27382 21.58859 224.56480 21.70959 224.92180 21.70959 L238.47081 21.70959 C239.05281 21.70959 239.42482 21.45358 239.58681 20.94159 L242.74382 7.72260 C242.80782 7.42657 242.72679 7.16257 242.50081 6.93457 C242.27382 6.70557 241.98280 6.59058 241.62682 6.59058 L228.07881 6.59058 C227.81880 6.59058 227.58479 6.66559 227.37379 6.81259 C227.16380 6.96057 227.02681 7.14258 226.96181 7.35858 L223.80479 20.57758 C223.73979 20.87457 223.82082 21.13159 224.04781 21.34558 Z M247.89180 0.00058 C248.76482 0.00058 249.58180 0.15659 250.34380 0.46558 C251.10381 0.77658 251.74382 1.19357 252.26180 1.71858 C252.77980 2.24458 253.15282 2.84457 253.37880 3.51758 C253.60481 4.19257 253.62181 4.89258 253.42680 5.62057 L248.90981 24.49957 C248.65080 25.63159 247.99580 26.54758 246.94380 27.24759 C245.89180 27.95059 244.68681 28.29959 243.32680 28.29959 L218.65779 28.29959 C217.75081 28.29959 216.91679 28.14459 216.15681 27.83557 C215.39580 27.52457 214.76482 27.10757 214.26280 26.58157 C213.76082 26.05557 213.39680 25.44958 213.17079 24.76157 C212.94279 24.07559 212.91081 23.36758 213.07280 22.63959 L217.63780 3.80058 C217.89680 2.66858 218.54381 1.75359 219.57982 1.05157 C220.61580 0.35059 221.81380 0.00058 223.17381 0.00058 L247.89180 0.00058 Z" />
      <path d="M308.57301 15.49149 C307.84901 18.10449 305.01500 20.22247 302.24303 20.22247 C299.47102 20.22247 297.81001 18.10449 298.53401 15.49149 C299.25700 12.87848 302.09102 10.76050 304.86400 10.76050 C307.63600 10.76050 309.29701 12.87848 308.57301 15.49149 Z M312.47401 6.97549 L299.34901 6.97549 C297.98402 6.97549 296.58803 8.01947 296.23100 9.30649 L292.80501 21.67648 C292.44801 22.96350 293.26701 24.00748 294.63200 24.00748 L307.75700 24.00748 C309.12300 24.00748 310.51903 22.96350 310.87602 21.67648 L314.30202 9.30649 C314.65800 8.01947 313.84001 6.97549 312.47401 6.97549 Z" />
      <path d="M302.94771 17.67798 L303.14571 16.96198 C304.00670 16.96198 304.88969 16.30298 305.11369 15.49097 L305.87370 15.49097 C305.53972 16.69699 304.22670 17.67798 302.94771 17.67798 Z M301.99272 15.49097 L301.23372 15.49097 C301.56770 14.28598 302.87971 13.30499 304.15871 13.30499 L303.96071 14.01999 C303.09972 14.01999 302.21770 14.67999 301.99272 15.49097 Z M304.48970 12.11197 C302.51170 12.11197 300.48372 13.62799 299.96770 15.49097 C299.45171 17.35498 300.64070 18.87097 302.61772 18.87097 C304.59471 18.87097 306.62270 17.35498 307.13872 15.49097 C307.65471 13.62799 306.46672 12.11197 304.48970 12.11197 Z" />
      <path d="M280.88350 12.95508 L276.41249 12.86707 C275.90050 12.86707 275.36250 12.99408 274.85350 13.23709 L274.31050 13.49509 C273.92250 13.68008 273.50648 13.67609 273.22649 13.48508 L272.90150 13.26407 C272.51949 13.00409 272.03648 12.86707 271.50551 12.86707 L270.16649 12.86707 L270.68150 11.01007 L272.00648 11.01007 C272.50151 11.01007 272.95549 11.12909 273.32451 11.35709 L273.80351 11.65308 C274.08949 11.82907 274.50050 11.82208 274.87950 11.63507 L275.34251 11.40607 C275.86751 11.14706 276.42549 11.01007 276.95650 11.01007 L281.39751 11.09808 L280.88350 12.95508 Z M280.00249 16.13809 L275.53151 16.05008 C275.01949 16.05008 274.48149 16.17706 273.97151 16.42007 L273.42949 16.67807 C273.04149 16.86307 272.62450 16.85907 272.34450 16.66809 L272.01949 16.44708 C271.63750 16.18707 271.15550 16.05008 270.62450 16.05008 L268.44151 16.05008 L268.95549 14.19308 L271.12450 14.19308 C271.61949 14.19308 272.07350 14.31207 272.44249 14.54007 L272.92149 14.83609 C273.20750 15.01208 273.61848 15.00507 273.99849 14.81808 L274.46150 14.58908 C274.98650 14.33008 275.54451 14.19308 276.07451 14.19308 L280.51649 14.28107 L280.00249 16.13809 Z M279.14449 19.23209 L274.64949 19.23209 C274.13750 19.23209 273.59950 19.36008 273.09050 19.60309 L272.54750 19.86108 C272.15950 20.04608 271.74348 20.04208 271.46251 19.85107 L271.13850 19.63007 C270.75648 19.37009 270.27351 19.23209 269.74251 19.23209 L268.44051 19.10007 L268.95451 17.24307 L270.24251 17.37607 C270.73851 17.37607 271.19249 17.49509 271.56151 17.72308 L272.04051 18.01907 C272.32549 18.19507 272.73750 18.18808 273.11650 18.00107 L273.57951 17.77206 C274.10451 17.51309 274.66249 17.37607 275.19350 17.37607 L279.65950 17.37607 L279.14449 19.23209 Z M283.30650 6.98807 L270.18150 6.98807 C268.81551 6.98807 267.41951 8.03107 267.06248 9.31808 L263.63649 21.68909 C263.28050 22.97607 264.09850 24.01907 265.46349 24.01907 L278.58949 24.01907 C279.95451 24.01907 281.35051 22.97607 281.70750 21.68909 L285.13350 9.31808 C285.48949 8.03107 284.67149 6.98807 283.30650 6.98807 Z" />
      <path d="M339.31981 12.30591 C338.94780 12.79590 338.35680 13.24789 337.80782 13.55991 C336.92482 14.06192 336.05980 14.24991 335.18282 14.12891 C335.08882 14.11591 334.74382 14.01392 334.69279 14.03491 L332.68282 16.35590 C333.04082 16.56992 333.38182 16.80191 333.69081 17.06689 C333.90181 17.24789 334.33980 17.61890 334.42580 17.86392 C334.67381 18.57190 334.75282 19.45590 334.96080 20.18890 C334.88481 20.97690 333.69682 21.36090 333.46880 20.60590 C333.26881 19.94592 333.19182 19.22491 332.98180 18.56790 C332.41881 17.99789 331.76781 17.48792 330.92882 17.22891 C330.04179 17.99292 328.96281 18.63589 327.86681 18.55692 C327.46080 18.52789 326.58980 18.24789 326.45180 17.91190 C326.22081 17.34991 327.02681 16.56192 327.67082 16.77890 C328.14281 16.93890 328.28981 17.22189 328.98882 16.96490 C329.71980 16.69592 330.28181 15.97491 330.73582 15.41290 C331.38481 14.60989 332.06181 13.82291 332.75481 13.04590 C332.77580 13.00192 332.75481 13.02090 332.73280 13.01291 C332.02281 12.73792 331.12682 13.05890 330.44380 13.61591 C330.24080 13.78091 330.08681 13.98691 329.83180 14.08591 C329.28481 14.29990 328.67680 13.95490 328.94081 13.41492 C329.11882 13.05090 330.07582 12.37592 330.46382 12.15991 C331.51582 11.57291 332.54280 11.43390 333.51180 11.71490 C334.14580 11.89890 334.53880 12.28790 335.09282 12.56091 C335.83281 12.92590 336.64180 12.94092 337.52480 12.32791 C337.85881 12.09689 338.18681 11.67291 338.57381 11.60190 C339.00380 11.52390 339.37282 11.74591 339.36781 12.13391 L339.31981 12.30591 Z M335.20680 10.41690 C335.44582 10.20190 335.71782 10.08691 336.01280 10.00690 L336.44582 10.00690 C337.38081 10.20892 337.35780 11.43491 336.35081 11.99292 C335.05479 12.70990 334.11882 11.39392 335.20680 10.41690 Z M341.63380 6.99490 L328.50880 6.99490 C327.14281 6.99490 325.74681 8.03790 325.39082 9.32492 L321.96480 21.69592 C321.60780 22.98291 322.42580 24.02591 323.79179 24.02591 L336.91679 24.02591 C338.28282 24.02591 339.67882 22.98291 340.03581 21.69592 L343.46181 9.32492 C343.81779 8.03790 342.99980 6.99490 341.63380 6.99490 Z" />
      <path d="M365.76289 13.27631 C363.43388 13.50131 364.03990 10.42529 366.16689 10.19131 C368.47490 9.93631 367.87691 13.07230 365.76289 13.27631 Z M365.68388 20.42331 L355.23189 20.40530 C354.93889 20.27731 354.85588 19.94431 355.13091 19.63629 L359.57890 15.18930 C359.87389 14.89032 360.25288 14.85132 360.48491 15.07730 L361.94688 18.29932 C361.99690 18.31030 362.14790 18.14630 362.18889 18.10831 C362.76189 17.57230 363.30690 16.91730 363.88890 16.40231 C364.29890 16.03931 364.66188 15.99231 364.88689 16.36832 C365.46590 17.33432 365.77989 18.63931 366.34090 19.63629 C366.46089 19.97232 366.09288 20.38730 365.68388 20.42331 Z M370.85689 6.78430 L357.73189 6.78430 C356.36690 6.78430 354.97090 7.82730 354.61391 9.11432 L351.18788 21.48529 C350.83089 22.77231 351.64989 23.81531 353.01491 23.81531 L366.13991 23.81531 C367.50591 23.81531 368.90190 22.77231 369.25890 21.48529 L372.68489 9.11432 C373.04088 7.82730 372.22289 6.78430 370.85689 6.78430 Z" />
      <path d="M23.03900 0.93750 C16.60000 1.00951 11.07600 5.54449 9.75200 11.84549 L0.00000 58.24750 C6.09500 59.52850 12.07500 55.62650 13.35600 49.53149 L18.86501 23.31851 C20.27700 16.59949 26.19000 11.77951 33.05600 11.75250 L71.04800 11.60150 C77.26100 11.57651 82.26399 6.49350 82.18901 0.28050 L23.03900 0.93750 Z" />
      <path d="M21.95800 49.27930 L21.40800 51.89630 L67.16800 51.34531 C73.39600 51.26929 78.38300 46.16031 78.30800 39.93231 L32.66300 40.48230 C27.47500 40.54529 23.02500 44.20129 21.95800 49.27930 Z" />
      <path d="M67.16220 21.67841 L67.14420 20.14240 L38.60320 20.48642 C33.38420 20.54941 28.98920 24.16141 27.91620 29.26941 L27.52220 31.14340 L58.28419 30.77341 C63.23920 30.71341 67.22121 26.63339 67.16220 21.67841 Z" />
    </svg>
  );
}

const scenes = [
  {
    id: 1,
    duration: 5500,
    tag: 'MEDIA DAY | COMUNIDADE FOTO ESPORTES',
    title: 'FORTALECENDO A NOSSA PARCERIA',
    description:
      'Pensando em valorizar ainda mais o seu box e os seus atletas, preparamos uma ação especial: o Media Day Foto Esportes.',
  },
  {
    id: 2,
    duration: 6500,
    tag: '📷 O QUE É O MEDIA DAY?',
    title: 'UM DIA INTEIRO NO SEU BOX',
    description:
      'Fotógrafos da nossa comunidade registrando todos os treinos, da primeira à última turma, capturando a energia, a dedicação e a essência do espaço.',
  },
  {
    id: 3,
    duration: 5500,
    tag: 'ENTREGA ESPECIAL',
    title: 'SELEÇÃO DE IMAGENS PARA DIVULGAÇÃO',
    description:
      'Além da cobertura completa dos treinos, entregamos uma seleção estratégica para suas redes sociais, materiais publicitários e campanhas.',
  },
  {
    id: 4,
    duration: 7500,
    tag: '📅 COMO AGENDAR SEU MEDIA DAY?',
    title: 'PASSO A PASSO PARA RESERVAR',
    steps: [
      'Fale com Mateus ou Marília (Comunidade Foto Esportes)',
      'Agende com no mínimo 10 dias de antecedência para seleção da equipe',
      'Envie a grade completa de horários dos treinos do dia escolhido',
      'Deixe também agendadas as datas dos próximos meses',
    ],
  },
  {
    id: 5,
    duration: 6500,
    tag: '💡 COMO APROVEITAR AO MÁXIMO?',
    title: 'TURMAS CHEIAS E DIVULGAÇÃO PRÉVIA',
    description:
      'Escolha um dia de grande movimento no box e avise seus atletas antes que todos os treinos terão cobertura fotográfica profissional.',
  },
  {
    id: 6,
    duration: 6500,
    tag: 'FOTO ESPORTES',
    title: 'VAMOS AGENDAR O SEU MEDIA DAY?',
    description:
      'Uma experiência diferenciada para os seus atletas com imagens que traduzem a essência do seu box.',
    tagline: 'Memórias em Movimento',
  },
];

export default function App() {
  const [currentScene, setCurrentScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [user, setUser] = useState(null);
  const [monogramUrl, setMonogramUrl] = useState(null);
  const [isViewOnly, setIsViewOnly] = useState(true);

  const pointerDownTimeRef = useRef(0);
  const wasPlayingBeforeHoldRef = useRef(true);
  const holdTimeoutRef = useRef(null);
  const isHoldingRef = useRef(false);

  const totalScenes = scenes.length;

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('controls') === '1') {
        setIsViewOnly(false);
      }
    } catch (e) {
      // Ignora em ambientes sem query string
    }
  }, []);

  useEffect(() => {
    if (!auth) return;
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.error('Erro na autenticação:', err);
      }
    };
    initAuth();
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user || !db) return;

    const brandDocRef = doc(db, 'artifacts', appId, 'public', 'data', 'brand_assets', 'foto_esportes_logos');
    const unsubscribe = onSnapshot(
      brandDocRef,
      (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data();
          if (data.monogramDataUrl) setMonogramUrl(data.monogramDataUrl);
        }
      },
      (err) => console.error('Erro ao carregar monograma salvo:', err)
    );

    return () => unsubscribe();
  }, [user]);

  useEffect(() => {
    if (!isPlaying) return;

    const currentDuration = scenes[currentScene].duration;
    const intervalTime = 50;
    const step = (intervalTime / currentDuration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          if (currentScene < totalScenes - 1) {
            setCurrentScene((c) => c + 1);
            return 0;
          } else {
            setIsPlaying(false);
            return 100;
          }
        }
        return prev + step;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isPlaying, currentScene, totalScenes]);

  const handleRestart = () => {
    setCurrentScene(0);
    setProgress(0);
    setIsPlaying(true);
  };

  const handleTogglePlay = () => {
    if (!isPlaying && currentScene === totalScenes - 1 && progress >= 100) {
      handleRestart();
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const handleNextScene = () => {
    if (currentScene < totalScenes - 1) {
      setCurrentScene((c) => c + 1);
      setProgress(0);
    }
  };

  const handlePrevScene = () => {
    if (currentScene > 0) {
      setCurrentScene((c) => c - 1);
      setProgress(0);
    } else {
      setProgress(0);
    }
  };

  const handleStoryPointerDown = (e) => {
    if (e.target.closest('button') || e.target.closest('a')) return;

    pointerDownTimeRef.current = Date.now();
    isHoldingRef.current = false;
    wasPlayingBeforeHoldRef.current = isPlaying;

    if (holdTimeoutRef.current) clearTimeout(holdTimeoutRef.current);
    holdTimeoutRef.current = setTimeout(() => {
      isHoldingRef.current = true;
      setIsPlaying(false);
    }, 180);
  };

  const handleStoryPointerUp = (e) => {
    if (e.target.closest('button') || e.target.closest('a')) return;

    if (holdTimeoutRef.current) {
      clearTimeout(holdTimeoutRef.current);
      holdTimeoutRef.current = null;
    }

    const pressDuration = Date.now() - pointerDownTimeRef.current;

    if (isHoldingRef.current || pressDuration >= 180) {
      if (wasPlayingBeforeHoldRef.current) {
        setIsPlaying(true);
      }
      isHoldingRef.current = false;
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.clientX ?? (e.changedTouches && e.changedTouches[0]?.clientX) ?? rect.left + rect.width / 2;
    const relativeX = (clientX - rect.left) / rect.width;

    if (relativeX < 0.32) {
      handlePrevScene();
      setIsPlaying(true);
    } else if (relativeX > 0.68) {
      if (currentScene < totalScenes - 1) {
        handleNextScene();
        setIsPlaying(true);
      } else {
        handleRestart();
      }
    } else {
      handleTogglePlay();
    }
  };

  const handleStoryPointerCancel = () => {
    if (holdTimeoutRef.current) {
      clearTimeout(holdTimeoutRef.current);
      holdTimeoutRef.current = null;
    }
    if (isHoldingRef.current && wasPlayingBeforeHoldRef.current) {
      setIsPlaying(true);
    }
    isHoldingRef.current = false;
  };

  return (
    <div className="min-h-screen bg-[#07040E] flex flex-col items-center justify-center p-0 sm:p-4 font-sans text-[#F8F7FA] select-none overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Chakra+Petch:ital,wght@0,700;1,700;1,800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        .font-sport {
          font-family: 'Chakra Petch', sans-serif;
        }
        .font-sans {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }

        @keyframes slideUpFade {
          0% { opacity: 0; transform: translateY(24px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }

        @keyframes pulseGlow {
          0%, 100% { opacity: 0.85; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.03); }
        }

        @keyframes spinSlow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes barbellLift {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-14px); }
        }

        @keyframes flashBurst {
          0%, 85%, 100% { opacity: 0.25; transform: scale(0.85); }
          92% { opacity: 1; transform: scale(1.25); }
        }

        .anim-text-1 { animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .anim-text-2 { animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.12s forwards; opacity: 0; }
        .anim-text-3 { animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.24s forwards; opacity: 0; }
        .anim-text-4 { animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.36s forwards; opacity: 0; }

        .anim-float { animation: floatSlow 3.5s ease-in-out infinite; }
        .anim-pulse-slow { animation: pulseGlow 2.8s ease-in-out infinite; }
        .anim-spin-slow { animation: spinSlow 24s linear infinite; transform-origin: center; }
        .anim-lift { animation: barbellLift 2.4s ease-in-out infinite; }
        .anim-flash { animation: flashBurst 3s ease-in-out infinite; }

        html, body {
          margin: 0;
          padding: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          overscroll-behavior: none;
          background-color: #160E2C;
        }
      `}</style>

      {/* FRAME VERTICAL 9:16 RESPONSIVO (100% FIXO NA TELA DO CELULAR SEM VÃOS OU ROLAGEM) */}
      <div
        onPointerDown={handleStoryPointerDown}
        onPointerUp={handleStoryPointerUp}
        onPointerCancel={handleStoryPointerCancel}
        onContextMenu={(e) => e.preventDefault()}
        className={`fixed inset-0 sm:static w-full sm:max-w-[430px] ${
          isViewOnly ? 'h-full sm:h-[92dvh] sm:max-h-[860px]' : 'h-[86dvh] sm:h-[82dvh] sm:max-h-[820px]'
        } bg-[#160E2C] rounded-none sm:rounded-[28px] shadow-[0_0_60px_rgba(124,58,237,0.3)] border-0 sm:border border-[#8B5CF6]/30 overflow-hidden overscroll-none flex flex-col justify-between touch-manipulation cursor-pointer`}
      >
        {/* Grid Técnico de Fundo */}
        <div
          className="absolute inset-0 opacity-[0.14] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #8B5CF6 1px, transparent 1px), linear-gradient(to bottom, #8B5CF6 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />

        {/* Glow Ambient Violeta */}
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#7C3AED] rounded-full blur-[110px] opacity-30 pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#5B21B6] rounded-full blur-[110px] opacity-35 pointer-events-none" />

        {/* Barra de Progresso Estilo Stories (Topo) */}
        <div className="relative z-20 px-5 pt-4 flex gap-1.5">
          {scenes.map((scene, idx) => (
            <button
              key={scene.id}
              onClick={() => {
                setCurrentScene(idx);
                setProgress(0);
              }}
              aria-label={`Ir para cena ${idx + 1}`}
              className="flex-1 h-1 bg-white/15 rounded-full overflow-hidden cursor-pointer"
            >
              <div
                className="h-full bg-gradient-to-r from-[#A78BFA] to-[#7C3AED] transition-all duration-75 ease-linear"
                style={{
                  width:
                    idx < currentScene
                      ? '100%'
                      : idx === currentScene
                      ? `${progress}%`
                      : '0%',
                }}
              />
            </button>
          ))}
        </div>

        {/* Cabeçalho Estilo Stories do Instagram */}
        <div className="relative z-20 px-6 pt-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-[#1E1342]/90 border border-[#8B5CF6]/45 shadow-[0_0_15px_rgba(124,58,237,0.3)] flex items-center justify-center p-1.5 overflow-hidden shrink-0">
              <FotoEsportesMonogram
                customSrc={monogramUrl}
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-[13px] font-bold tracking-tight text-[#F8F7FA]">
              @fotoesportesma
            </span>
          </div>
          <span className="text-[11px] font-mono text-[#A78BFA] font-semibold">
            0{currentScene + 1} / 0{totalScenes}
          </span>
        </div>

        {/* PALCO CENTRAL DA ANIMAÇÃO (AJUSTÁVEL A QUALQUER ALTURA DE TELA) */}
        <div
          key={currentScene}
          className="relative z-10 flex-1 min-h-0 flex flex-col justify-between px-5 sm:px-7 py-3 sm:py-5 overflow-y-auto no-scrollbar"
        >
          {/* ILUSTRAÇÃO VETORIAL SVG ANIMADA POR CENA */}
          <div className="flex-1 min-h-[120px] max-h-[210px] sm:max-h-[240px] flex items-center justify-center my-1 shrink">
            {currentScene === 0 && <Scene1Svg />}
            {currentScene === 1 && <Scene2Svg />}
            {currentScene === 2 && <Scene3Svg />}
            {currentScene === 3 && <Scene4Svg />}
            {currentScene === 4 && <Scene5Svg />}
            {currentScene === 5 && <Scene6Svg />}
          </div>

          {/* TIPOGRAFIA CINÉTICA DA CENA */}
          <div className="space-y-2.5 sm:space-y-3 pb-2 shrink-0">
            <div className="anim-text-1 inline-block px-3 py-1 rounded-full bg-[#7C3AED]/25 border border-[#A78BFA]/40">
              <span className="text-[10px] sm:text-[11px] font-extrabold tracking-[0.16em] text-[#C4B5FD] uppercase">
                {scenes[currentScene].tag}
              </span>
            </div>

            <h1 className="anim-text-2 font-sport text-[26px] sm:text-[34px] font-extrabold leading-[1.06] tracking-tight text-[#F8F7FA] uppercase">
              {scenes[currentScene].title}
            </h1>

            {scenes[currentScene].description && (
              <p className="anim-text-4 text-[14px] sm:text-[15px] leading-relaxed text-[#F8F7FA]/80 font-normal">
                {scenes[currentScene].description}
              </p>
            )}

            {/* Lista animada específica para a Cena 4 */}
            {scenes[currentScene].steps && (
              <div className="space-y-2 pt-0.5">
                {scenes[currentScene].steps.map((step, i) => (
                  <div
                    key={i}
                    style={{ animationDelay: `${0.15 + i * 0.14}s` }}
                    className="opacity-0 anim-text-1 flex items-center gap-2.5 bg-[#F8F7FA]/[0.05] border border-[#A78BFA]/20 rounded-xl px-3 py-2"
                  >
                    <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] text-[#F8F7FA] font-black text-[11px] sm:text-xs flex items-center justify-center shrink-0 shadow-sm">
                      {i + 1}
                    </span>
                    <span className="text-[12.5px] sm:text-[13.5px] font-medium text-[#F8F7FA]/90 leading-snug">
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Assinatura Final na Cena 6 */}
            {scenes[currentScene].tagline && (
              <div className="anim-text-4 pt-2 border-t border-[#A78BFA]/20 flex items-center justify-between gap-2">
                <span className="text-xs italic text-[#F8F7FA]/75">
                  “{scenes[currentScene].tagline}”
                </span>
                <a
                  href="https://wa.me/5598999635202?text=Ol%C3%A1!%20Vi%20a%20apresenta%C3%A7%C3%A3o%20do%20Media%20Day%20Foto%20Esportes%20e%20gostaria%20de%20agendar%20para%20o%20meu%20box!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] hover:from-[#8B5CF6] hover:to-[#7C3AED] text-[#F8F7FA] text-xs font-black uppercase tracking-wider shadow-[0_0_20px_rgba(124,58,237,0.45)] transition shrink-0"
                >
                  Agendar Agora
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Detalhe visual inferior de viewfinder de câmera */}
        <div className="relative z-20 px-6 pb-4 flex items-center justify-between text-[10px] font-mono text-[#F8F7FA]/35">
          <span>{isPlaying ? 'REC ● 60FPS' : 'PAUSADO ❚❚'}</span>
          <span>TOQUE NAS BORDAS • SEGURE P/ PAUSAR</span>
        </div>
      </div>

      {/* CONTROLES EXTERNOS DISCRETOS */}
      {!isViewOnly && (
        <>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 bg-[#160E2C] border border-[#8B5CF6]/25 px-4 py-2 rounded-full shadow-lg">
            <button
              onClick={handlePrevScene}
              disabled={currentScene === 0}
              className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 disabled:opacity-30 transition cursor-pointer"
              title="Cena Anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={handleTogglePlay}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] hover:from-[#8B5CF6] hover:to-[#7C3AED] text-[#F8F7FA] font-bold text-xs uppercase tracking-wider transition cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current" /> Pausar
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" /> Play
                </>
              )}
            </button>

            <button
              onClick={handleNextScene}
              disabled={currentScene === totalScenes - 1}
              className="p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 disabled:opacity-30 transition cursor-pointer"
              title="Próxima Cena"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="w-px h-4 bg-white/15 mx-0.5" />

            <button
              onClick={handleRestart}
              className="p-2 rounded-full text-white/70 hover:text-[#A78BFA] hover:bg-white/10 transition cursor-pointer"
              title="Reiniciar Animação"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <p className="mt-2 text-[11px] text-white/40 flex items-center gap-1.5 text-center">
            <Sparkles className="w-3 h-3 text-[#A78BFA]" />
            Interação estilo Stories ativa • Toque nas bordas ou segure para pausar
          </p>
        </>
      )}
    </div>
  );
}

/* ============================================================================
   ILUSTRAÇÕES VETORIAIS (SVG) ANIMADAS NA IDENTIDADE VISUAL FOTO ESPORTES
   ============================================================================ */

function Scene1Svg() {
  return (
    <svg viewBox="0 0 260 220" className="w-60 h-52 overflow-visible">
      <circle
        cx="130"
        cy="110"
        r="86"
        fill="none"
        stroke="#8B5CF6"
        strokeWidth="1.5"
        strokeDasharray="8 8"
        className="anim-spin-slow opacity-60"
      />
      <path d="M35 45 V25 H55" fill="none" stroke="#F8F7FA" strokeWidth="3" strokeLinecap="round" />
      <path d="M225 45 V25 H205" fill="none" stroke="#F8F7FA" strokeWidth="3" strokeLinecap="round" />
      <path d="M35 175 V195 H55" fill="none" stroke="#F8F7FA" strokeWidth="3" strokeLinecap="round" />
      <path d="M225 175 V195 H205" fill="none" stroke="#F8F7FA" strokeWidth="3" strokeLinecap="round" />

      <g className="anim-float">
        <rect
          x="65"
          y="72"
          width="130"
          height="84"
          rx="16"
          fill="#1E1342"
          stroke="#F8F7FA"
          strokeWidth="3.5"
        />
        <path
          d="M102 72 L112 56 H148 L158 72"
          fill="#1E1342"
          stroke="#F8F7FA"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <rect x="80" y="63" width="16" height="9" rx="3" fill="#8B5CF6" />
        <circle cx="130" cy="114" r="28" fill="#160E2C" stroke="#8B5CF6" strokeWidth="4" />
        <circle cx="130" cy="114" r="15" fill="none" stroke="#F8F7FA" strokeWidth="2" strokeDasharray="24 10" />
        <circle cx="137" cy="107" r="4" fill="#F8F7FA" />
      </g>

      <g className="anim-flash" style={{ transformOrigin: '198px 54px' }}>
        <polygon
          points="198,32 203,48 219,53 203,58 198,74 193,58 177,53 193,48"
          fill="#A78BFA"
        />
      </g>
    </svg>
  );
}

function Scene2Svg() {
  return (
    <svg viewBox="0 0 260 220" className="w-60 h-52 overflow-visible">
      <path
        d="M 30 155 A 100 100 0 0 1 230 155"
        fill="none"
        stroke="#8B5CF6"
        strokeWidth="2.5"
        strokeDasharray="6 6"
        className="opacity-70"
      />
      <circle cx="42" cy="115" r="5" fill="#8B5CF6" />
      <circle cx="130" cy="55" r="6" fill="#F8F7FA" />
      <circle cx="218" cy="115" r="5" fill="#8B5CF6" />

      <circle cx="130" cy="102" r="13" fill="none" stroke="#F8F7FA" strokeWidth="3.5" />
      <path
        d="M130 116 V152 M130 152 L112 184 M130 152 L148 184"
        stroke="#F8F7FA"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <g className="anim-lift">
        <path
          d="M130 126 L98 92 M130 126 L162 92"
          stroke="#F8F7FA"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <line x1="52" y1="92" x2="208" y2="92" stroke="#A78BFA" strokeWidth="4" strokeLinecap="round" />
        <rect x="62" y="72" width="9" height="40" rx="3" fill="#7C3AED" />
        <rect x="74" y="77" width="7" height="30" rx="2" fill="#F8F7FA" />
        <rect x="189" y="72" width="9" height="40" rx="3" fill="#7C3AED" />
        <rect x="179" y="77" width="7" height="30" rx="2" fill="#F8F7FA" />
      </g>
    </svg>
  );
}

function Scene3Svg() {
  return (
    <svg viewBox="0 0 260 220" className="w-60 h-52 overflow-visible">
      <g transform="rotate(-10 110 115)">
        <rect
          x="52"
          y="48"
          width="115"
          height="135"
          rx="12"
          fill="#1E1342"
          stroke="#F8F7FA"
          strokeWidth="2.5"
          opacity="0.6"
        />
      </g>

      <g className="anim-float">
        <rect
          x="76"
          y="38"
          width="124"
          height="146"
          rx="14"
          fill="#1A1038"
          stroke="#8B5CF6"
          strokeWidth="3.5"
        />
        <rect x="88" y="50" width="100" height="92" rx="8" fill="#261852" />
        <path
          d="M92 134 L118 98 L138 118 L158 88 L184 134 Z"
          fill="#8B5CF6"
          opacity="0.9"
        />
        <circle cx="114" cy="74" r="8" fill="#F8F7FA" />
        <circle cx="96" cy="162" r="6" fill="#8B5CF6" />
        <rect x="108" y="158" width="54" height="8" rx="4" fill="#F8F7FA" opacity="0.85" />
      </g>

      <g className="anim-pulse-slow" style={{ transformOrigin: '198px 46px' }}>
        <circle cx="198" cy="46" r="18" fill="#7C3AED" />
        <path
          d="M190 46 L196 52 L207 40"
          fill="none"
          stroke="#F8F7FA"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}

function Scene4Svg() {
  return (
    <svg viewBox="0 0 260 180" className="w-52 h-36 overflow-visible">
      <g className="anim-float">
        <rect
          x="55"
          y="24"
          width="150"
          height="132"
          rx="16"
          fill="#1E1342"
          stroke="#F8F7FA"
          strokeWidth="3"
        />
        <path
          d="M55 40 C55 31 62 24 71 24 H189 C198 24 205 31 205 40 V58 H55 Z"
          fill="#7C3AED"
        />
        <rect x="88" y="14" width="8" height="20" rx="4" fill="#F8F7FA" />
        <rect x="164" y="14" width="8" height="20" rx="4" fill="#F8F7FA" />

        <rect x="76" y="74" width="22" height="18" rx="4" fill="#2D1D5E" />
        <rect x="108" y="74" width="22" height="18" rx="4" fill="#2D1D5E" />
        <rect x="140" y="74" width="22" height="18" rx="4" fill="#2D1D5E" />
        <rect x="172" y="74" width="14" height="18" rx="4" fill="#2D1D5E" />

        <rect x="76" y="102" width="22" height="18" rx="4" fill="#2D1D5E" />
        <rect x="108" y="102" width="22" height="18" rx="4" fill="#8B5CF6" className="anim-pulse-slow" />
        <rect x="140" y="102" width="22" height="18" rx="4" fill="#2D1D5E" />
        <rect x="172" y="102" width="14" height="18" rx="4" fill="#2D1D5E" />

        <text x="130" y="142" textAnchor="middle" fill="#F8F7FA" fontSize="12" fontWeight="bold" letterSpacing="2">
          10 DIAS ANTES
        </text>
      </g>
    </svg>
  );
}

function Scene5Svg() {
  return (
    <svg viewBox="0 0 260 220" className="w-60 h-52 overflow-visible">
      <path
        d="M175 52 Q195 72 175 92"
        fill="none"
        stroke="#A78BFA"
        strokeWidth="3.5"
        strokeLinecap="round"
        className="anim-pulse-slow"
      />
      <path
        d="M188 42 Q216 72 188 102"
        fill="none"
        stroke="#F8F7FA"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.7"
      />

      <g className="anim-float">
        <path
          d="M95 66 L152 44 V100 L95 78 Z"
          fill="#7C3AED"
          stroke="#F8F7FA"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <rect x="82" y="64" width="14" height="16" rx="3" fill="#F8F7FA" />
        <path d="M96 78 L104 98 H93 L87 78" fill="#F8F7FA" />
      </g>

      <g transform="translate(0, 22)">
        <circle cx="76" cy="126" r="10" fill="none" stroke="#F8F7FA" strokeWidth="3" />
        <path d="M58 164 C58 148 94 148 94 164" fill="none" stroke="#F8F7FA" strokeWidth="3" strokeLinecap="round" />

        <circle cx="130" cy="118" r="12" fill="#8B5CF6" />
        <path d="M108 164 C108 144 152 144 152 164" fill="none" stroke="#8B5CF6" strokeWidth="4" strokeLinecap="round" />

        <circle cx="184" cy="126" r="10" fill="none" stroke="#F8F7FA" strokeWidth="3" />
        <path d="M166 164 C166 148 202 148 202 164" fill="none" stroke="#F8F7FA" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function Scene6Svg() {
  return (
    <div className="relative flex items-center justify-center w-full h-52">
      <svg viewBox="0 0 260 220" className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
        <circle
          cx="130"
          cy="110"
          r="92"
          fill="none"
          stroke="#A78BFA"
          strokeWidth="1.5"
          strokeDasharray="10 10"
          className="anim-spin-slow opacity-40"
        />
      </svg>

      <div className="anim-pulse-slow relative z-10 w-full px-5 py-7 rounded-2xl bg-[#160E2C]/90 border border-[#8B5CF6]/50 shadow-[0_0_40px_rgba(124,58,237,0.35)] flex items-center justify-center">
        <FotoEsportesFullLogo className="w-full max-w-[310px] h-auto" />
      </div>
    </div>
  );
}