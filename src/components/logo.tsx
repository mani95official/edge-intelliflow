import React from "react";

interface LogoProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  repeat?: boolean;
}

export function Logo({ className, repeat = false, ...props }: LogoProps) {
  return (
    <svg
      viewBox="0 0 1820 248"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`logo-container ${repeat ? "repeat-animation" : ""} ${className || ""}`}
      {...props}
    >
      <style>{`
        @keyframes bounceIn {
          0% {
            opacity: 0;
            transform: scale(0.3) translateY(-10px);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.02) translateY(1px);
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        @keyframes bounceInRepeat {
          0% {
            opacity: 0;
            transform: scale(0.3) translateY(-10px);
          }
          4.17% {
            opacity: 0.8;
            transform: scale(1.02) translateY(1px);
          }
          8.33% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
          80% {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
          85% {
            opacity: 0.5;
            transform: scale(0.9) translateY(-2px);
          }
          90%, 100% {
            opacity: 0;
            transform: scale(0.3) translateY(-10px);
          }
        }

        @keyframes drawIn {
          from {
            opacity: 0;
            transform: scaleY(0);
          }
          to {
            opacity: 1;
            transform: scaleY(1);
          }
        }

        @keyframes drawInRepeat {
          0% {
            opacity: 0;
            transform: scaleY(0);
          }
          10% {
            opacity: 1;
            transform: scaleY(1);
          }
          80% {
            opacity: 1;
            transform: scaleY(1);
          }
          90%, 100% {
            opacity: 0;
            transform: scaleY(0);
          }
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        .logo-container {
          cursor: pointer;
          overflow: visible;
        }

        .logo-container .logo-letter {
          transition: opacity 0.3s, fill 0.3s, transform 0.3s;
          transform-origin: center;
        }

        .logo-container:hover .logo-letter {
          opacity: 0.85;
          transform: translateY(-2px);
        }

        /* Staggered load animations for EdgeIntelliTech */
        .logo-letter-1 { animation: bounceIn 0.45s ease-out 0.04s both; transform-origin: 54px 100px; }
        .logo-letter-2 { animation: bounceIn 0.45s ease-out 0.08s both; transform-origin: 200px 100px; }
        .logo-letter-3 { animation: bounceIn 0.45s ease-out 0.12s both; transform-origin: 370px 120px; }
        .logo-letter-4 { animation: bounceIn 0.45s ease-out 0.16s both; transform-origin: 536px 110px; }
        .logo-letter-5 { animation: bounceIn 0.45s ease-out 0.20s both; transform-origin: 641px 100px; }
        .logo-letter-6 { animation: bounceIn 0.45s ease-out 0.24s both; transform-origin: 729px 100px; }
        .logo-letter-7 { animation: bounceIn 0.45s ease-out 0.28s both; transform-origin: 835px 100px; }
        .logo-letter-8 { animation: bounceIn 0.45s ease-out 0.32s both; transform-origin: 943px 110px; }

        .logo-slash-1 {
          transform-origin: 1055px 100px;
          animation: drawIn 0.55s cubic-bezier(0.175, 0.885, 0.32, 1.275) 0.38s both;
          transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), filter 0.4s;
        }

        .logo-slash-2 {
          transform-origin: 1142px 100px;
          animation: drawIn 0.55s cubic-bezier(0.175, 0.885, 0.32, 1.275) 0.44s both;
          transition: transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), filter 0.4s;
        }

        .logo-i-stem {
          transform-origin: 1226px 110px;
          animation: bounceIn 0.45s ease-out 0.50s both;
        }

        .logo-i-dot {
          transform-origin: 1226px 11px;
          animation: bounceIn 0.45s ease-out 0.56s both, blink 2s infinite ease-in-out 1.5s;
          transition: fill 0.3s, filter 0.3s, transform 0.3s;
        }

        .logo-letter-9 { animation: bounceIn 0.45s ease-out 0.62s both; transform-origin: 1328px 100px; }
        .logo-letter-10 { animation: bounceIn 0.45s ease-out 0.66s both; transform-origin: 1465px 110px; }
        .logo-letter-11 { animation: bounceIn 0.45s ease-out 0.70s both; transform-origin: 1612px 110px; }
        .logo-letter-12 { animation: bounceIn 0.45s ease-out 0.74s both; transform-origin: 1743px 100px; }

        /* Repeating animation rules */
        .logo-container.repeat-animation .logo-letter-1 { animation: bounceInRepeat 6s ease-out 0.04s infinite; }
        .logo-container.repeat-animation .logo-letter-2 { animation: bounceInRepeat 6s ease-out 0.08s infinite; }
        .logo-container.repeat-animation .logo-letter-3 { animation: bounceInRepeat 6s ease-out 0.12s infinite; }
        .logo-container.repeat-animation .logo-letter-4 { animation: bounceInRepeat 6s ease-out 0.16s infinite; }
        .logo-container.repeat-animation .logo-letter-5 { animation: bounceInRepeat 6s ease-out 0.20s infinite; }
        .logo-container.repeat-animation .logo-letter-6 { animation: bounceInRepeat 6s ease-out 0.24s infinite; }
        .logo-container.repeat-animation .logo-letter-7 { animation: bounceInRepeat 6s ease-out 0.28s infinite; }
        .logo-container.repeat-animation .logo-letter-8 { animation: bounceInRepeat 6s ease-out 0.32s infinite; }

        .logo-container.repeat-animation .logo-slash-1 { animation: drawInRepeat 6s cubic-bezier(0.175, 0.885, 0.32, 1.275) 0.38s infinite; }
        .logo-container.repeat-animation .logo-slash-2 { animation: drawInRepeat 6s cubic-bezier(0.175, 0.885, 0.32, 1.275) 0.44s infinite; }

        .logo-container.repeat-animation .logo-i-stem { animation: bounceInRepeat 6s ease-out 0.50s infinite; }
        .logo-container.repeat-animation .logo-i-dot { animation: bounceInRepeat 6s ease-out 0.56s infinite; }

        .logo-container.repeat-animation .logo-letter-9 { animation: bounceInRepeat 6s ease-out 0.62s infinite; }
        .logo-container.repeat-animation .logo-letter-10 { animation: bounceInRepeat 6s ease-out 0.66s infinite; }
        .logo-container.repeat-animation .logo-letter-11 { animation: bounceInRepeat 6s ease-out 0.70s infinite; }
        .logo-container.repeat-animation .logo-letter-12 { animation: bounceInRepeat 6s ease-out 0.74s infinite; }

        /* Hover interactions */
        .logo-container:hover .logo-slash-1 {
          transform: translate(-10px, -6px);
          filter: drop-shadow(0 0 8px rgba(0, 13, 255, 0.8));
        }

        .logo-container:hover .logo-slash-2 {
          transform: translate(10px, 6px);
          filter: drop-shadow(0 0 8px rgba(0, 13, 255, 0.8));
        }

        .logo-container:hover .logo-i-dot {
          fill: #000DFF;
          transform: translateY(-4px) scale(1.2);
          filter: drop-shadow(0 0 6px rgba(0, 13, 255, 0.9));
        }
      `}</style>

      <defs>
        <linearGradient id="slash-grad-1" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#000DFF" />
          <stop offset="0%" stopColor="#000DFF">
            <animate attributeName="offset" values="-0.3; 1.0; 1.0" dur="2.5s" repeatCount="indefinite" />
          </stop>
          <stop offset="0%" stopColor="#99bbff">
            <animate attributeName="offset" values="-0.15; 1.15; 1.15" dur="2.5s" repeatCount="indefinite" />
          </stop>
          <stop offset="0%" stopColor="#000DFF">
            <animate attributeName="offset" values="0.0; 1.3; 1.3" dur="2.5s" repeatCount="indefinite" />
          </stop>
          <stop offset="100%" stopColor="#000DFF" />
        </linearGradient>
        <linearGradient id="slash-grad-2" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#000DFF" />
          <stop offset="0%" stopColor="#000DFF">
            <animate attributeName="offset" values="-0.3; 1.0; 1.0" dur="2.5s" begin="0.5s" repeatCount="indefinite" />
          </stop>
          <stop offset="0%" stopColor="#99bbff">
            <animate attributeName="offset" values="-0.15; 1.15; 1.15" dur="2.5s" begin="0.5s" repeatCount="indefinite" />
          </stop>
          <stop offset="0%" stopColor="#000DFF">
            <animate attributeName="offset" values="0.0; 1.3; 1.3" dur="2.5s" begin="0.5s" repeatCount="indefinite" />
          </stop>
          <stop offset="100%" stopColor="#000DFF" />
        </linearGradient>
      </defs>

      {/* Edge */}
      {/* E */}
      <path className="logo-letter logo-letter-1" d="M0 12.5H108V29.5H18.75V92.5H90V109H18.75V171H110V187.5H0V12.5Z" fill="currentColor" />
      {/* d */}
      <path className="logo-letter logo-letter-2" d="M255 12.5H273.25V187.5H255V166.5C248.5 174 240 180 230 184.5C220 189 209 191.5 197 191.5C182.5 191.5 170 188.417 159.333 182.25C148.667 175.917 140.333 167.167 134.333 156C128.5 144.833 125.583 132.083 125.583 117.75C125.583 103.25 128.5 90.4167 134.333 79.25C140.333 68.0833 148.667 59.3333 159.333 53C170 46.6667 182.5 43.5 197 43.5C209 43.5 220 46 230 50.5C240 55 248.5 61 255 68.5V12.5ZM197 174.5C207.167 174.5 216.167 172.25 224 167.75C232 163.25 238.25 156.75 242.75 148.25C247.25 139.75 249.5 129.583 249.5 117.75C249.5 105.75 247.25 95.5 242.75 87C238.25 78.3333 232 71.75 224 67.25C216.167 62.75 207.167 60.5 197 60.5C186.833 60.5 177.75 62.75 169.75 67.25C161.917 71.75 155.75 78.3333 151.25 87C146.75 95.5 144.5 105.75 144.5 117.75C144.5 129.583 146.75 139.75 151.25 148.25C155.75 156.75 161.917 163.25 169.75 167.75C177.75 172.25 186.833 174.5 197 174.5Z" fill="currentColor" />
      {/* g */}
      <path className="logo-letter logo-letter-3" d="M424 47.5H442.25V187.5C442.25 204 437.5 217.5 428 227C418.5 236.5 404.5 241 386 241C370 241 356 238 344 232C332 226 323.5 217.5 318.5 206.5L333.5 197.5C337 205 343.5 211 353 215.5C362.5 220 373.5 222.5 386 222.5C398.5 222.5 408.5 219.5 415 213C421.5 206.5 424 198 424 187.5V166.5C417.5 174 409 180 399 184.5C389 189 378 191.5 366 191.5C351.5 191.5 339 188.417 328.333 182.25C317.667 175.917 309.333 167.167 303.333 156C297.5 144.833 294.583 132.083 294.583 117.75C294.583 103.25 297.5 90.4167 303.333 79.25C309.333 68.0833 317.667 59.3333 328.333 53C339 46.6667 351.5 43.5 366 43.5C378 43.5 389 46 399 50.5C409 55 417.5 61 424 68.5V47.5ZM366 174.5C376.167 174.5 385.167 172.25 393 167.75C401 163.25 407.25 156.75 411.75 148.25C416.25 139.75 418.5 129.583 418.5 117.75C418.5 105.75 416.25 95.5 411.75 87C407.25 78.3333 401 71.75 393 67.25C385.167 62.75 376.167 60.5 366 60.5C355.833 60.5 346.75 62.75 338.75 67.25C330.917 71.75 324.75 78.3333 320.25 87C315.75 95.5 313.5 105.75 313.5 117.75C313.5 129.583 315.75 139.75 320.25 148.25C324.75 156.75 330.917 163.25 338.75 167.75C346.75 172.25 355.833 174.5 366 174.5Z" fill="currentColor" />
      {/* e */}
      <path className="logo-letter logo-letter-4" d="M536.5 191.5C522 191.5 509.417 188.417 498.75 182.25C488.083 175.917 479.75 167.167 473.75 156C467.917 144.833 465 132.083 465 117.75C465 103.25 467.917 90.4167 473.75 79.25C479.75 68.0833 488.083 59.3333 498.75 53C509.417 46.6667 522 43.5 536.5 43.5C546 43.5 554.833 45.3333 563 49C571.167 52.5 578.167 57.75 584 64.75C590 71.5833 594.417 80 597.25 90C600.25 99.8333 601.333 111.083 600.5 123.75H475.5V107.25H594.5L583.75 116.25C583.75 105.25 581.833 95.5833 578 87.25C574.167 78.9167 568.75 72.4167 561.75 67.75C554.75 62.9167 546.333 60.5 536.5 60.5C525.5 60.5 516.083 63 508.25 68C500.417 72.8333 494.417 79.5833 490.25 88.25C486.083 96.75 484 106.583 484 117.75C484 128.75 486.083 138.583 490.25 147.25C494.417 155.75 500.417 162.417 508.25 167.25C516.083 172.083 525.5 174.5 536.5 174.5C549.333 174.5 559.25 171.5 566.25 165.5C573.25 159.333 578.083 151.917 580.75 143.25H600C597.667 152.917 593.667 161.333 588 168.5C582.333 175.667 575.167 181.333 566.5 185.5C557.833 189.5 547.833 191.5 536.5 191.5Z" fill="currentColor" />

      {/* Intelli */}
      {/* I */}
      <path className="logo-letter logo-letter-5" d="M632 12.5H650.75V187.5H632V12.5Z" fill="currentColor" />
      {/* n */}
      <path className="logo-letter logo-letter-6" d="M672 47.5H690.25V72C692.417 67.1667 695.5 62.5833 699.5 58.25C703.5 53.9167 708.667 50.4167 715 47.75C721.5 44.9167 729.25 43.5 738.25 43.5C747.25 43.5 755.333 45.3333 762.5 49C769.833 52.6667 775.583 58.75 779.75 67.25C783.917 75.5833 786 86.9167 786 101.25V187.5H767.75V104.5C767.75 94.8333 766.667 86.6667 764.5 80C762.333 73.3333 758.75 68.25 753.75 64.75C748.917 61.25 742.5 59.5 734.5 59.5C726.167 59.5 718.667 62 712 67C705.333 71.8333 700 78.5 696 87C692.167 95.5 690.25 105.333 690.25 116.5V187.5H672V47.5Z" fill="currentColor" />
      {/* t */}
      <path className="logo-letter logo-letter-7" d="M794 47.5H867.75V63H794V47.5ZM820 12.5H838.25V154.5C838.25 160.667 839.583 165.167 842.25 168C845.083 170.667 849.083 172 854.25 172H871.75V187.5H854C842.667 187.5 834.167 184.333 828.5 178C822.833 171.667 820 163.833 820 154.5V12.5Z" fill="currentColor" />
      {/* e */}
      <path className="logo-letter logo-letter-8" d="M943.5 191.5C929 191.5 916.417 188.417 905.75 182.25C895.083 175.917 886.75 167.167 880.75 156C874.917 144.833 872 132.083 872 117.75C872 103.25 874.917 90.4167 880.75 79.25C886.75 68.0833 895.083 59.3333 905.75 53C916.417 46.6667 929 43.5 943.5 43.5C953 43.5 961.833 45.3333 970 49C978.167 52.5 985.167 57.75 991 64.75C997 71.5833 1001.42 80 1004.25 90C1007.25 99.8333 1008.33 111.083 1007.5 123.75H882.5V107.25H1001.5L990.75 116.25C990.75 105.25 988.833 95.5833 985 87.25C981.167 78.9167 975.75 72.4167 968.75 67.75C961.75 62.9167 953.333 60.5 943.5 60.5C932.5 60.5 923.083 63 915.25 68C907.417 72.8333 901.417 79.5833 897.25 88.25C893.083 96.75 891 106.583 891 117.75C891 128.75 893.083 138.583 897.25 147.25C901.417 155.75 907.417 162.417 915.25 167.25C923.083 172.083 932.5 174.5 943.5 174.5C956.333 174.5 966.25 171.5 973.25 165.5C980.25 159.333 985.083 151.917 987.75 143.25H1007C1004.67 152.917 1000.67 161.333 995 168.5C989.333 175.667 982.167 181.333 973.5 185.5C964.833 189.5 954.833 191.5 943.5 191.5Z" fill="currentColor" />

      {/* Slashes for 'll' */}
      <path className="logo-slash logo-slash-1" d="M1065.14 12.5H1100.64L1050.64 187.5H1015.14L1065.14 12.5Z" fill="url(#slash-grad-1)" />
      <path className="logo-slash logo-slash-2" d="M1149.42 12.5H1184.92L1134.92 187.5H1099.42L1149.42 12.5Z" fill="url(#slash-grad-2)" />

      {/* i */}
      <path className="logo-i-stem" d="M1217.62 47.5H1235.87V187.5H1217.62V47.5Z" fill="currentColor" />
      <path className="logo-i-dot" d="M1215.62 0H1237.87V23.25H1215.62V0Z" fill="currentColor" />

      {/* Tech */}
      {/* T */}
      <path className="logo-letter logo-letter-9" d="M1268 12.5H1388V29.5H1337.12V187.5H1318.88V29.5H1268V12.5Z" fill="currentColor" />
      {/* e */}
      <path className="logo-letter logo-letter-10" d="M1465.5 191.5C1451 191.5 1438.42 188.417 1427.75 182.25C1417.08 175.917 1408.75 167.167 1402.75 156C1396.92 144.833 1394 132.083 1394 117.75C1394 103.25 1396.92 90.4167 1402.75 79.25C1408.75 68.0833 1417.08 59.3333 1427.75 53C1438.42 46.6667 1451 43.5 1465.5 43.5C1475 43.5 1483.83 45.3333 1492 49C1500.17 52.5 1507.17 57.75 1513 64.75C1519 71.5833 1523.42 80 1526.25 90C1529.25 99.8333 1530.33 111.083 1529.5 123.75H1404.5V107.25H1523.5L1512.75 116.25C1512.75 105.25 1510.83 95.5833 1507 87.25C1503.17 78.9167 1497.75 72.4167 1490.75 67.75C1483.75 62.9167 1475.33 60.5 1465.5 60.5C1454.5 60.5 1445.08 63 1437.25 68C1429.42 72.8333 1423.42 79.5833 1419.25 88.25C1415.08 96.75 1413 106.583 1413 117.75C1413 128.75 1415.08 138.583 1419.25 147.25C1423.42 155.75 1429.42 162.417 1437.25 167.25C1445.08 172.083 1454.5 174.5 1465.5 174.5C1478.33 174.5 1488.25 171.5 1495.25 165.5C1502.25 159.333 1507.08 151.917 1509.75 143.25H1529C1526.67 152.917 1522.67 161.333 1517 168.5C1511.33 175.667 1504.17 181.333 1495.5 185.5C1486.83 189.5 1476.83 191.5 1465.5 191.5Z" fill="currentColor" />
      {/* c */}
      <path className="logo-letter logo-letter-11" d="M1612.5 191.5C1598 191.5 1585.42 188.417 1574.75 182.25C1564.08 175.917 1555.75 167.167 1549.75 156C1543.92 144.833 1541 132.083 1541 117.75C1541 103.25 1543.92 90.4167 1549.75 79.25C1555.75 68.0833 1564.08 59.3333 1574.75 53C1585.42 46.6667 1598 43.5 1612.5 43.5C1622 43.5 1630.83 45.3333 1639 49C1647.17 52.5 1654.17 57.75 1660 64.75C1665 70.75 1668.5 78 1670.5 86.5H1652C1649.5 80 1645.5 74.5 1640 70.5C1633.5 65.5 1624 60.5 1612.5 60.5C1601.5 60.5 1592.08 63 1584.25 68C1576.42 72.8333 1570.42 79.5833 1566.25 88.25C1562.08 96.75 1560 106.583 1560 117.75C1560 128.75 1562.08 138.583 1566.25 147.25C1570.42 155.75 1576.42 162.417 1584.25 167.25C1592.08 172.083 1601.5 174.5 1612.5 174.5C1624 174.5 1633.5 169.5 1640 164.5C1645.5 160.5 1649.5 155 1652 148.5H1670.5C1668.5 157 1665 164.25 1660 170.25C1654.17 177.25 1647.17 182.5 1639 186C1630.83 189.667 1622 191.5 1612.5 191.5Z" fill="currentColor" />
      {/* h */}
      <path className="logo-letter logo-letter-12" d="M1686 12.5H1704.25V72C1706.42 67.1667 1709.5 62.5833 1713.5 58.25C1717.5 53.9167 1722.67 50.4167 1729 47.75C1735.5 44.9167 1743.25 43.5 1752.25 43.5C1761.25 43.5 1769.33 45.3333 1776.5 49C1783.83 52.6667 1789.58 58.75 1793.75 67.25C1797.92 75.5833 1800 86.9167 1800 101.25V187.5H1781.75V104.5C1781.75 94.8333 1780.67 86.6667 1778.5 80C1776.33 73.3333 1772.75 68.25 1767.75 64.75C1762.92 61.25 1756.5 59.5 1748.5 59.5C1740.17 59.5 1732.67 62 1726 67C1719.33 71.8333 1714 78.5 1710 87C1706.17 95.5 1704.25 105.333 1704.25 116.5V187.5H1686V12.5Z" fill="currentColor" />
    </svg>
  );
}
