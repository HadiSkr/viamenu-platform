<template>
    <body class="pos class-1" id="takeaway">
      <!-- header -->
      <div class="header_row">
        <div class="logo_container">
          <router-link to="/home">
          <img class="logo" src="../assets/LOGO _ HOME.png" alt="Home">
        </router-link>
        </div>
        <div class="links d-flex flex-row">
          <router-link to="/pos" class="centered pos active">
            <span class="element">POS</span>
          </router-link>
          <router-link to="/dinein" class="centered dinein">
          <span class="element">Dine-In</span>
        </router-link>
        <router-link to="/takeaway" class="centered takeaway">
          <span class="element">Takeaway</span>
        </router-link>
        <router-link to="/delivery" class="centered delivery">
          <span class="element">Delivery</span>
        </router-link>
          <div class="centered bills"><span class="element">Bills</span></div>
        </div>
        <div class="righttext text-right d-flex flex-row">
          <div class="d-flex flex-column justify-content-center">
            <div class="">Username</div>
            <div class="">Restaurant Name</div>
            <div class="">  
              <span>20/07/2022</span>
              <span> | </span>
              <span>04:40 PM</span>
            </div>
          </div>
        </div>
      </div>
      <!-- main box -->
      <div class="main_box">
        <div class="left_panel">
          <div class="header">
            <div class="">ALL BILLS</div>
            <div class="d-flex flex-row justify-content-center p-1">
              <input type="checkbox" class="toggle-button"> <span class="showpaidtxt">SHOW PAID</span>
            </div>
          </div>
          <div class="cards-container d-flex flex-row flex-wrap">
            <!-- Dynamic cards based on API data -->
            <div v-for="order in orders" :key="order.id" class="takeaway-cards p-2">
              <div class="d-flex flex-column align-items-center">
                <div class="symbol">
                  <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
                    viewBox="0 0 512 512" style="enable-background:new 0 0 512 512;" xml:space="preserve">
                    <image style="overflow:visible;" width="512" height="512" xlink:href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJ
                                    bWFnZVJlYWR5ccllPAAAAyFpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdp
                                    bj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6
                                    eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNS1jMDE0IDc5LjE1
                                    MTQ4MSwgMjAxMy8wMy8xMy0xMjowOToxNSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJo
                                    dHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlw
                                    dGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAv
                                    IiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RS
                                    ZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpD
                                    cmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIChXaW5kb3dzKSIgeG1wTU06SW5zdGFuY2VJ
                                    RD0ieG1wLmlpZDozRkYxMkQ4MTA4QkYxMUVEODdGOTk2QThFMUE2MDczQiIgeG1wTU06RG9jdW1l
                                    bnRJRD0ieG1wLmRpZDozRkYxMkQ4MjA4QkYxMUVEODdGOTk2QThFMUE2MDczQiI+IDx4bXBNTTpE
                                    ZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjNGRjEyRDdGMDhCRjExRUQ4N0Y5
                                    OTZBOEUxQTYwNzNCIiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjNGRjEyRDgwMDhCRjExRUQ4
                                    N0Y5OTZBOEUxQTYwNzNCIi8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBt
                                    ZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+UIuSOgAADrJJREFUeNrs3V1u6zYUhdHQ0AQy/0HeIfA+
                                    9AftRZA4sUgecq8FFGgfmkSSzfOJtpPWe38DALI8nAIAEAAAgAAAAAQAACAAAAABAAAIAACgquvV
                                    L/Dr1y9nEYA7+MU0n2v//Y/39/e1AQAABv/U89Tu+GJeAgDA8A88ZwIAAAIJAADc/QeeOwEAAHYA
                                    AAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAAM5c8Bw978LnWSNc9fAQAGPoAAAEMfQACA
                                    oQ8gAMDgB9L5FAAY/oAdAMDgBwQAYPADAgAw+AEBABj8gAAADH5gFz4FAIY/YAcAMPgBAQAY/IAA
                                    AAx+QAAABj8gAMDgL6q5XHgeIQDgzEXLkAcEAIQMfkMfEABg8AMIADD4AQQAGPwAAgAMfiCcvwUA
                                    hj9gBwAMfoMfEABg8Bv8gAAAg9/gBwQAGPwGPyAAwOA3+IFd+BQAhr/hD9gBAIPf4AcEABj8Bj8g
                                    AMDgN/gBAQAGv8EPCAAw+AF24VMAGP6GP2AHAAx+gx8QAGDwG/yAAACDH0AAgMEPIADA4AfYhU8B
                                    YPgb/oAdADD4AQQAGPwAAgAMfgABAAY/gAAAgx9gFz4FgOEPYAfAwEGQsDWhByEBYFEHPloThAB8
                                    4bHxk9zwB9wcQFAAeGIDQFgAGP6A9QJucHkiA4AdAMMfAAQAACAA3P0DgAAw/AFAABj+ACAAAAAB
                                    4O4fmMuvAwY7AABA5QBw9w+4+wc7AACGP4xQ6VcBj7r7txjA2c9xz/d9rxcCwEIAhonnvOGPALAQ
                                    gGHiOW/wM9TjwAedhQAMfwx/NgkACwEYKJ7zhj8CADBQDH84PQDuWigsBmD44+4fOwCA4Y/hjwAA
                                    DH/guACwKIDhD9gBAAx/QAAAhj8gAADDHwQAgOHvGiIAAAx/EAAAhj8c6HIKAMOfRdfLyxB2AADD
                                    3/AHAQAY/oAAAAx/QAAAhj/1ry0CADAgDH8QAIDhb/ifwDUUADELFhj+BodrzDH8HgDA8Mdj1g4A
                                    YCE1/F1nBMAczQMbDH+2us6upwAADAXDAgRAxmIGni+Gv2uNACi4SHigg+HPuGvtugoAtQueH4aE
                                    a40AqPnA9+AHwx/Xlg9cxR5YIxYnEQAGhNCDoB0AwPA3/F1fNgkADzAw/HHnzwR+FTBg+Bv8rrEd
                                    AIsJ4Plq+Hv8JJw7OwCAxdvgd53tAFhYAM/R4kN/5kecm8fSuc+/q/gBekMLGP7u7HMeU9b8ic+9
                                    a4OD9YAAw99wzrjW4nIi7wEALM4Gv2sd6OGBCHgeGv6utQCo/ID0oAQDwfB3rQkLAA9O8JybPfgN
                                    fwSABykY/u76XWsEQJUHqwcsGAiGv2vND10HPXB9XBAMBMPftSYkAEbGgCcGiYOqOZ8GPxkensyA
                                    4e86YwcAyBxYhr/BjwAADAaD3/VFAGQ+sT1hSBlchr/BjwAA3Bka/q4rAgAwJAx/1xMBEPQE90Ti
                                    9AHWnDcDH+wAAIa/AU+gh1MAUVIGi98HAnYALI4Q9Pg2+CFsB8CTHkON7lggLwAAwx8QAMAfTt7+
                                    N/whNAB8/A9y7/r74ccHAgDAcAQBABj+wAt8DPAvtv/B4Ac7ABYEIPy53kKPGwEAYPiDAAAw/OEo
                                    O78HwMf/wOAfNfh7sXNhncIOAGD4u+sHAQDUHKqGPwiA0ouEJz/UeU5XGf53ri/txvMDAgDCnB6q
                                    Kwa/+EcAOAUQdZdt+APxAWAhAMPf+oIAsGiAoTvxZ5j5c3xny78P+v7WPgQAsPyOcuUgseUPAgAI
                                    2wkw/EEALF9ALAwwbyBX+ojfqvXFywAIAKBUuI4eKD7iBwIACNsJsOUPAqDUYmKRwC7Ax8+vXvBr
                                    zTovM9YXaw+lXE4B8MEgXPkauqD/+jyLCQQAhO4CzH7tvhUZ+O6oQQAAC3YGKkUQ8IJd3gPg9X/w
                                    WB517DPXFx8HRAAAIuAHxyviQQAAQQPR4IfAALD9DyLnpPXFywAIAEDcfnFcwh0EABAUAQY/CACL
                                    CYQ9zpufFwSA17jg+8Oobf7zJ6wv3geAAADclb55vR8EABAXAQY/CID/8fE/OPvOeuXPVmF98TIA
                                    AgCICwFhDov5Y0CQFwIr7xoNfhAAn7L9D+eEQLXnYaX1pb3ZwkcAAIvvyPugr8ucqHHOEQDArUO7
                                    G/QgAE5YzADPJeeEeBU/BeD1MCBpffFxQAQAACAAAICQAPDxPyBxffEyAHYAAAABAAAIgKfY/ges
                                    L7BRAHjtCkheX7wPADsAAIAAAAAODQAf/wOsL14GwA4AACAAAIDjAsD2P2B9sZZhBwCAQvGDAAAA
                                    BEAttswA6wtsFAC2qADry7josMZy/A4AACAAAICqAeDjf4D1Zfz39jIAdgAAAAEAAAJgMtv/gPUF
                                    7AAAMDBCvA8AAQAACAAAEACTeH0OsL7M/1m8DIAdAAAQAACAABjM9j9gfbHmYQcAgA0jCQEAAAiA
                                    OWyFAdYX2CgAbD0B1pf1cWItZtsdAABAAAAAVQPAx/8A60udn9HLANgBAAABAAAIgJvY/gesL2AH
                                    AIACseJ9AAIAABAAZxcvgPUFJgSALSbA+lI3WqzRAgAAEAAAgAD4IR/PAawv41gbsQMAwPKYQgAA
                                    AALgNba4AOsLbBQAtpSAUawv90eMcyoAAAABAAAIgCf5eA4wivVl3LF4GUAAAAACAAAQAF+wPQeM
                                    Yn0BOwAADIga7wMQAACAANizZAGsLzAhAGwdAaNYX+bFjXMtAAAAAQAACIA/+HgOMIr1xTEywOUU
                                    TF+smu/vseD8sMFj12NRAHDzYt8HLfTp3/+UO9WTzw9QSKX3AOy84PVJ/4/vX/f69wKPKc5cX6Bs
                                    AFioSNQHDX6sL1Vix7kXAAx8knTf31CyAAMreA8AGMiAHYBlvD5H9cFv+O+rOWaoGwDgrh9AAIDh
                                    DyAAwPAHuJU3AYLBD9gBAMMfQADM4d2qGP5YX8AOABj+IH4QAACAAAB3/wCv8ykADH+Y95iyLY8A
                                    AMOfwMdTFwJU4SUALNbjWOQ9ngQodgAgiMEP2AGAsLt/w9/jyS4AdgAgaPgb/IAdAAhj+AMCAMLu
                                    /g1/QACA4Q8gAOBkhj8gACDs7t/wBwQAuPMHEABw8t2/4Q8IAABAAIC7fwABAEcx/IHj+FXA592p
                                    7vb9HROAHQBw9w8gAMDdP4AAAHf/AAIARt79G/6AAAAABACczt0/IABgE978ByAAwN0/gADA3T8A
                                    AgAABADwD9v/gADA0Njk3Nn+BxAAIOQABIDh4ZwBIAA4ju1/gB+6nIJb72hP/l30Jx+b3QjADgAA
                                    IABYdydZaXu74t1/L3jNAAQAACAA7ALsuwtw8mv/AAIAABAA2AWofPfv9X8AAQAACAC7AKff/QMg
                                    AECUAAgAuwAJd/9+/S+AAAAABIBdgNPv/gEQACBMAASAXYCEu3+v/wMIAADgpy6nYOouwF13sH2D
                                    YwXADgCIEwABYPg4RgAEADzBGwABBIA7ZMcGgAAAgQIgAAwixwSAAAAABIA75g2PxRsAAQQAACAA
                                    4DneowAgAABAAAAAAgAAEACwlk8AAAgAAOAOl1OwvVff3e4OG8AOAIgkAAEAAAgA2JSXOQAEAMER
                                    IAQABIC70tBjEQIAAoC33DfICQFAAGB4BxMCgAAAIQAgAEAIAAgAiAsBAAEAAAgAmGXlGx3tAgAC
                                    AAAQAJCyCwAgAGBxBAgBgJtcTgGb7gbMen3e+wAAOwBgRwBAAIAQABAAfEN3TEIAQACAEAAQADw9
                                    6Cp+LSEAIAAAAAEAc3XHACAAAAABAAACAAAQAACAAAAABAAAIAAAAAEAAFR3OQXwqVd/nbBf5APY
                                    AeD4gdD9LI4FEAAAgADgRm2Tr+k8O6+AAAAABAAAIAAAAAEAAAgAAEAAAAACAAAQANAdE4AAAAAE
                                    ADylFf1aAAIAABAAO+iOEQABAAAIAJ7SNv3aAAgAAEAAAAACAAAQAPAd3bEBCAAAQADAU9omXxNA
                                    AAAAAgAAEAAAgAAAAAEAAAgARumOFQABAAAIAJ7SDvkeoyTsPNhdAQQAACAA4A5t068NIAAAAAEA
                                    AAgAAEAAAIAAAAAEAAAgAAAAAQCV+FsLAAIAABAA7tgc83P8rQVAAAAAAoCMu1N3qQACAAAQAACA
                                    AAAABAAAIAAAAAEAY/k9CwACAAAQAPAcv2cBEAAAgAAAAAQAACAAAAABAJvqh34vAAFgQBlQAAgA
                                    znHXx+pmhE8vdsyAAMAugLv/wcdvZwUQALw0RPoGX7dtfo4Nf+Bol1MwRRswAPoNw9ZQev7cNOcW
                                    EAAk3LGKrLrn2Ov/wMu8BGDRdqwAAgAAEACwl+YYAQSAxdsxAiAADMiQY3N+AQQAIssxAQgAi3nS
                                    MTXnFkAAWNQdCwACwOAMOQbnF0AAWOBDf3bnF0AAWOhDf+bm5wUQABb93OFkxwJAABgAocOpasC4
                                    6wem8tcAaw/aXuzncY6dW0AAMHk49IXf2zl2bgEBgDtF5xhgd94DAAACAAAQAACAAADgX73I1wAB
                                    ALDR8BcBCACA0OEvAhAAAKHDXwQgAABCh78IQAAAhA5/EYAAAAgd/iIAAQAQOvxFAAIAIHwAiwAE
                                    AEDo4BUBCACA0IErAhAAAKGDVgQgAABCB6wIQAAAhA5WEYAAAAgdqCIAAQAQOkhFAAIAIHSAigAE
                                    AECxwdn+/kcEIAAAgob/R/8uAhAAAAHDXwQgAABCh78IQAAAhA5/EYAAAAgd/iIAAQAQOvxFAAIA
                                    4ABt0f8LAgBgw+EvAhAAAKHDXwQgAABCh78IQAAAhA5/EYAAAAgd/iIAAQAQOvxFAAIAIHT4iwAE
                                    AEDo8BcBCACA8AEsAhAAAKGDVwQgAABCB64I4HZXgZ/BH6wAKrEmYQcAABAAAIAAAAAEAAAgAAAA
                                    AQAACAAAQAAAAAIAABAAAIAAAAAqBIA/UgFwHmu7AAAABIBSBHD3z/auAQ8Yf0oTwOCn+sXu3bwG
                                    gDTeAwAAAgAAEAAAgAAAAAQAACAAAAABAACU9VuAAQBJZy7fCyQoAAAAAABJRU5ErkJggg==" transform="matrix(1 0 0 1 0.7209 1.5116)">
                                    </image>  
                </svg>
                </div>
                <div class="order-no">
                  <span class="light">Order #: </span>
                  <span class="order-id heavy">{{ order.id }}</span>
                </div>
                <div class="amount mt-2">
                  <span class="light">Amount: </span>
                  <span class="amount-value heavy">{{ order.totalPay }} AED</span>
                </div>
                <div class="opencard mt-2" @click="navigateToPos(order.id)">
                  <span>OPEN</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="right_panel">
          <div class="right right1 d-flex flex-column justify-content-center align-items-center">
                                        <image id="image0_2_63" width="512" height="512" xlink:href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyFpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNS1jMDE0IDc5LjE1MTQ4MSwgMjAxMy8wMy8xMy0xMjowOToxNSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIChXaW5kb3dzKSIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDo0Q0NDRTdENDA4QkYxMUVEQTkyRkMyNjdDNzJBREU4NiIgeG1wTU06RG9jdW1lbnRJRD0ieG1wLmRpZDo0Q0NDRTdENTA4QkYxMUVEQTkyRkMyNjdDNzJBREU4NiI+IDx4bXBNTTpEZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjRDQ0NFN0QyMDhCRjExRURBOTJGQzI2N0M3MkFERTg2IiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjRDQ0NFN0QzMDhCRjExRURBOTJGQzI2N0M3MkFERTg2Ii8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBtZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+yynrpwAADkVJREFUeNrs3Wty2zYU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"/>
            <div class="txt">Dine in</div>
          </div>
          <div class="right right2 d-flex flex-column justify-content-center align-items-center">
            <img class=""  src="../assets/Takeaway 1.png" alt="Takeaway">
            <div class="txt">Takeaway</div>
          </div>
          <div class="right right3 d-flex flex-column justify-content-center align-items-center">
            <img class=""  src="../assets/Delivery 1.png" alt="Delivery">
            <div class="txt">Delivery</div>
          </div>
          <div class="right right7 d-flex flex-column justify-content-center align-items-center">
            <svg xmlns="http://www.w3.org/2000/svg" class="dollarsign" width="27" height="48" viewBox="0 0 320 512">
              <path d="M160 0C177.7 0 192 14.33 192 32V67.68C193.6 67.89 195.1 68.12 196.7 68.35C207.3 69.93 238.9 75.02 251.9 78.31C268.1 82.65 279.4 100.1 275 117.2C270.7 134.3 253.3 144.7 236.1 140.4C226.8 137.1 198.5 133.3 187.3 131.7C155.2 126.9 127.7 129.3 108.8 136.5C90.52 143.5 82.93 153.4 80.92 164.5C78.98 175.2 80.45 181.3 82.21 185.1C84.1 189.1 87.79 193.6 95.14 198.5C111.4 209.2 136.2 216.4 168.4 225.1L171.2 225.9C199.6 233.6 234.4 243.1 260.2 260.2C274.3 269.6 287.6 282.3 295.8 299.9C304.1 317.7 305.9 337.7 302.1 358.1C295.1 397 268.1 422.4 236.4 435.6C222.8 441.2 207.8 444.8 192 446.6V480C192 497.7 177.7 512 160 512C142.3 512 128 497.7 128 480V445.1C127.6 445.1 127.1 444.1 126.7 444.9L126.5 444.9C102.2 441.1 62.07 430.6 35 418.6C18.85 411.4 11.58 392.5 18.76 376.3C25.94 360.2 44.85 352.9 60.1 360.1C81.9 369.4 116.3 378.5 136.2 381.6C168.2 386.4 194.5 383.6 212.3 376.4C229.2 369.5 236.9 359.5 239.1 347.5C241 336.8 239.6 330.7 237.8 326.9C235.9 322.9 232.2 318.4 224.9 313.5C208.6 302.8 183.8 295.6 151.6 286.9L148.8 286.1C120.4 278.4 85.58 268.9 59.76 251.8C45.65 242.4 32.43 229.7 24.22 212.1C15.89 194.3 14.08 174.3 17.95 153C25.03 114.1 53.05 89.29 85.96 76.73C98.98 71.76 113.1 68.49 128 66.73V32C128 14.33 142.3 0 160 0V0z"/>
            </svg>
            <div class="txt">Pay</div>
          </div>
          <div class="right right4 d-flex flex-column justify-content-center align-items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 52 52" fill="none">
              <path d="M35.8214 33.1429H51V3.67857C51 2.1942 49.8058 1 48.3214 1H3.67857C2.1942 1 1 2.1942 1 3.67857V48.3214C1 49.8058 2.1942 51 3.67857 51H33.1429V35.8214C33.1429 34.3482 34.3482 33.1429 35.8214 33.1429ZM50.2188 39.2813L39.2813 50.2188C38.779 50.721 38.0982 51 37.3839 51H36.7143V36.7143H51V37.3951C51 38.0982 50.721 38.779 50.2188 39.2813Z" stroke="white" stroke-width="2"/>
            </svg>
            <div class="txt">NOTES</div>
          </div>
          <div class="right right5 d-flex flex-column justify-content-center align-items-center">
            <img class=""  src="../assets/power-off 1.png" alt="log out">
            <div class="txt txt1">Logout</div>
          </div>
          <div class="right right6 d-flex flex-column justify-content-center align-items-center">
            <img class=""  src="../assets/ClosePOS 1.png" alt="END SESSION">
            <div class="txt txt1">END SESSION</div>
          </div>
        </div>
      </div>
    </body>
  </template>
  
  <script>
  export default {
    data() {
      return {
        orders: []
      }
    },
    methods: {
      navigateToPos(orderId) {
      this.$router.push({ name: "PosComponent" , params: { orderId: orderId}});
    },
    },
    async created() {
      try {
        const response = await fetch(`${this.$BASE_API_URL}/api/orders/types?types=3`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('authToken')}` 
      },
    });
        const data = await response.json();
        if (data.status && data.data) {
          this.orders = data.data;
        }
      } catch (error) {
        console.error('Error fetching orders:', error);
      }
    }
  }
  </script>