<template>
     <body class="class-1">
        <div class="pos" id="pos">
            <!-- header -->
            <PosAppHeader />
            <!-- main box -->
            <div class="main_box">
                <div class="left_panel">
                   <div class="menue">
  <!-- Add this search bar section at the top -->
  <div class="search-bar-container mb-2">
    <input 
      type="text" 
      v-model="searchQuery" 
      placeholder="Search products..." 
      class="search-input"
      @input="handleSearch"
    />
    <button v-if="searchQuery" @click="clearSearch" class="clear-search-btn">
      ×
    </button>
  </div>

  <div class="menue_icons">
    <div class="first_row">
  <div 
    class="aa" 
    :class="{ active: activeTab === 'hotkeys' }" 
    @click="setActiveTab('hotkeys')"
  >
    <span>HOT KEYS</span>
  </div>
  <div 
    class="ab" 
    :class="{ active: activeTab === 'categories' }" 
    @click="setActiveTab('categories')"
  >
    <span>MENU</span>
  </div>
</div>
  </div>
  
  <div class="line"></div>
  
  <div class="third_row d-flex flex-row flex-wrap">
    <!-- Hot Keys Content -->
    <template v-if="activeTab === 'hotkeys'">
      <div v-for="(item) in filteredHotkeys" :key="item.id" class="item" @click="addToOrder(item)"
      :style="item.image ? {background: `url(${item.image})`, backgroundSize: 'contain',backgroundRepeat: 'no-repeat',backgroundPosition: 'center'} : {backgroundColor: '#E3655B'}">
        <div v-if="item.image" class="w-75 text1 d-flex flex-column justify-content-center">
          <div>{{ item.price }} AED</div>
        </div>
        <div v-if="item.image" class="w-75 text2 d-flex flex-column justify-content-center">
          <div class="">{{  item.languages[0].name }}</div>
        </div>
        <div v-else class="itemmenue d-flex flex-column justify-content-center">
          <span class="text3">{{ item.languages[0].name }}</span>
        </div>
      </div>
    </template>
    
    <!-- Categories Content -->
    <template v-else>
      <!-- Show categories if none selected -->
      <template v-if="!selectedCategoryId">
        <div v-for="category in filteredCategories" :key="category.id" class="item" 
             @click="handleCategoryClick(category)"
             :style="category.image ? {background: `url(${category.image})`, backgroundSize: 'contain',backgroundRepeat: 'no-repeat',backgroundPosition: 'center'} : {backgroundColor: '#E3655B'}">
          <div v-if="category.image" class="w-75 text1 d-flex flex-column justify-content-center">
            <!-- You might want to add something here for categories -->
          </div>
          <div v-if="category.image" class="w-75 text2 d-flex flex-column justify-content-center">
            <div class="">{{ getCategoryName(category) }}</div>
          </div>
          <div v-else class="itemmenue d-flex flex-column justify-content-center">
            <span class="text3">{{ getCategoryName(category) }}</span>
          </div>
        </div>
      </template>
      
      <!-- Show products when a category is selected -->
      <template v-else>
        <div v-for="product in filteredCategoryProducts" :key="product.id" class="item" 
             @click="addToOrder(product)"
             :style="product.image ? {background: `url(${product.image})`, backgroundSize: 'contain',backgroundRepeat: 'no-repeat',backgroundPosition: 'center'} : {backgroundColor: '#E3655B'}">
          <div v-if="product.image" class="w-75 text1 d-flex flex-column justify-content-center">
            <div>{{ product.price }} AED</div>
          </div>
          <div v-if="product.image" class="w-75 text2 d-flex flex-column justify-content-center">
            <div class="">{{ product.languages[0].name }}</div>
          </div>
          <div v-else class="itemmenue d-flex flex-column justify-content-center">
            <span class="text3">{{ product.languages[0].name }}</span>
          </div>
        </div>
        
        <!-- Back button to return to categories -->
        <div class="item" @click="selectedCategoryId = null" style="background-color: #E3655B; cursor: pointer;">
          <div class="itemmenue d-flex flex-column justify-content-center">
            <span class="text3">Back to Categories</span>
          </div>
        </div>
      </template>
    </template>
  </div>
</div>
                    <div class="v_line"></div>
                    <div class="cards-container d-flex flex-row flex-wrap">
            <!-- Dynamic cards based on API data -->
            <div v-if="oredrType == 3" class="takeaway-cards p-2">
              <div class="d-flex flex-column align-items-center takeawayorder">
                <div class="symbol" style="width: 50px; height: 50px;">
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
                  <span class="order-id heavy">{{ orderId }}</span>
                </div>
              </div>
            </div>
          </div>
                    <div v-if="tableId>0" class="tables d-flex flex-row flex-wrap align-content-start" style="height: 604px;">
              <!-- Dynamic table cards based on API data -->
              <div
                   class="table-cards p-2 green" 
                  >
                <div class="d-flex flex-column align-items-center">
                    <div class="symbol" style="width: 50px; height: 50px;">
                      <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 512 512" style="enable-background:new 0 0 512 512;width:100%; height:100%" xml:space="preserve">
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
                                        RD0ieG1wLmlpZDo0Q0NDRTdENDA4QkYxMUVEQTkyRkMyNjdDNzJBREU4NiIgeG1wTU06RG9jdW1l
                                        bnRJRD0ieG1wLmRpZDo0Q0NDRTdENTA4QkYxMUVEQTkyRkMyNjdDNzJBREU4NiI+IDx4bXBNTTpE
                                        ZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjRDQ0NFN0QyMDhCRjExRURBOTJG
                                        QzI2N0M3MkFERTg2IiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjRDQ0NFN0QzMDhCRjExRURB
                                        OTJGQzI2N0M3MkFERTg2Ii8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBt
                                        ZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+yynrpwAADkVJREFUeNrs3Wty2zYUgNGAww1k/4v0EtDp
                                        tOlk3CiRLBK4j3N+t45F4vERku0x5/wGAPRyuAQAIAAAAAEAAAgAAEAAAAACAAAQAACAAAAABAAA
                                        IAAAAAEAAAgAAEAAAAACAAAQAACAAAAABAAAIAAAQAAAAAIAABAAAIAAAAAEAAAgAAAAAQAACAAA
                                        QAAAAAIAABAAAIAAAAAEAAAgAAAAAQAACAAAQAAAgAAAAAQAACAAAAABAAAIAABAAAAAAgAAEAAA
                                        gAAAAAQAACAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAEAAAgAAEAAAAACAAAQAACAAAAABAAAIAAA
                                        AAEAAAgAAEAAAAACAAAQAACAAAAABAAAIAAAAAEAAAIAABAAAIAAAAAEAAAgAAAAAQAACAAAQAAA
                                        AAIAABAAAIAAAAAEAAAgAAAAAQAACAAAQAAAAAIAAASASwAAAgAAEAAAgAAAAAQAACAAAAABAAAI
                                        AABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAAIAABAAAAAAgAABAAAIAAAAAEAAAgAAEAAAAACAAAQ
                                        AACAAAAABAAAIAAAAAEAAFzt/Pj4uOLrzBu+t+H2cKXv37+7CPzRRWsihN8jz2Av6NHXFwMAdN/0
                                        L90jz4AvSgwAYNN//d99aX88E7ywS14oABTb+N/aH49kL+7z9zSNOwDsQ6/v2UfSFxc9TgDw1B86
                                        To4iG6vTAADsNy/s5Uexp2oRAIA95onv+3CDAKDf3nIUfZEiAAB7ym9ew1F44xQBANhLHryWw40D
                                        gH57yNHghYoAAOwdn17X4UYCQL8942j0YkUAAPaKf1/j4V4DQD/nDbXzzh/pWfHnE/0RIQB2Pf1H
                                        2SPnGeiFff7/HdkDUMG48OtctjeewV7cr77m1SHgFACAFU//offGDJ8BsFkD0PWp/zZHkhd59b/h
                                        7QUA7toTUuyLmX4KwEkAAPaqQCcAWS+sUwAArtwLUj2oZvw9AE4CALA3NQwAEQCAPalpAFzF2wAA
                                        9oCWMgeAUwAA7EVOAACALgHgFAAAe5ATAABAAAAAAuABPwkAYO0XAAn5HAAA9h4nAACAAAAAbgkA
                                        76EDwFpv771/B4D30AGgl+EtAABoSAAAgAAAAAQAACAAAAABUIkfZQSw5guAhPwoIwD2HCcAAIAA
                                        AABuCQDvpwDAGpfsuT8CwHvoANDDuPIEAABIRAAAQEOnS8BFVnwO5K23qj4+PiK+Jlg+F0AAEH3D
                                        f/RvjoKvDd4Zo4KAl3kLgK8sPDPA9wDEmpcIAE+0FhjjAMxTc1wArOMIrNeCMpN8TTBvaymz1/gM
                                        ADZDqD+PPSBR+gQAmz9gTrMhAAywGouE+wjmNw1i7ucAcERkUAHmOk4AsCAA5jzFDAGAhQDMfZwA
                                        YAHgm7fBsAYgAMBmDSAAUP59Nn9hgbUAAYAJ3/TJfwgBrAlU5zcB/n8SDBO95ab/p3/XAon1z/on
                                        AIJvFG5wz83a68KTOtaBF3gLwOJx5cSwScL9G9Cd80xgOAEAT8aQYN7ZsAlzAmAw9nn698QPNU8E
                                        rONN1vHD0xye+sGcpN848RkA1WihARHgFKAhAYDNH8xRBAAAIACo4KqjPE8W0OsUwNsAAgBs/mDO
                                        IgA8MQNgbRcAyteTBGDuup4CAAAQAGzmyAuwhrAsAAyYOhwhgjlM0Rg7DBjEHJjD9ItBbwEAQEP+
                                        HHD94nv3CcATBHhqpCAnAAAgAAAAAQAACIBGKr3v7T08oPva4bNMjQLApgeAPcUJgMHrEgDWDAQA
                                        AAgAFD2AtUIAXMMHLgAg8J56KMB2Ze/eAtaHfvd22QkACQcDYE2gDwFgwgPWAgQAJj5gDaADfw2Q
                                        HwuAD26CjR8BgAVBEIANHwHQ02w+aSwYe8dexHs3jSkazqeyKn8GwGIDgL2kYQAAAAIAAFgRAN53
                                        AYCge+nvAsB76ACQ29hxAgAABCUAAEAAAAACAAAQAACAAOjAjzICWMMFQEJ+lBEAe4gTAABAAACA
                                        ALiF918AIOAe+qcA8B46ADgBAACSGAIAABAAL/I5BgBrtwAAAARABj7ICIC9wwnAlzhKArBmCwAD
                                        CgBrtQAwsACwRguAkHwOAAB7xk9O9/nLhSkqADz5OwFoeGOmQQdgHc66dz4TAFWedEfWmwTAsrW3
                                        zZ7nLQARkDW8wNoCb+gWAMOECrWAiQOwJnlgEQAioPnCJwaw6WPzFwCIAbDpw526/iIgG0z8hdJi
                                        ifGMPUEAuOEWTjB+sRcIADfeQgrGK/YAAUCrhRWMURAACtACC8Ym1v7IATATDAQhYKEFY7LHxj+M
                                        p+cDYDQaGORZcC26GIdY44OfABggePLC2MPaHui1CoDHF08IWIjBmLOel+U3AT5XUSY7gCf+UpwA
                                        KEhPZGCsWa+dAPBiUVoI4i3MJj42f0/6BAuAiouzgRdvsRQBVNv8jWfjzAkAJQLJExTY7El2AjAs
                                        3ly8wN01npwCkOmpzFhlCx8CZHcM3LX4iVWijyUfVmNrUAoAUg1YMOYh5wmApzJWLojGGxHHkM2f
                                        EGuWDwESMQJs3IhcCHYCcMUAtrizcqE03ogwdmz+hFs7fQYAAJwAQMlTADCWMVaCBIBjWVZOBuON
                                        XWPG5k+pEwADGk9PYOySfLztfAvAUxkAvB+OX4rNY+E3KALY+SRlrLFyrHj6Z9X4+fJY8yFAAIgZ
                                        AeOJ/+bLIvwiIH+4BQBu2OTvOgGwaVNiEoCxSkdR3gLw/iwAJAoAv7IVAJwAiAAA6BIAV7/fJQIA
                                        IMkJgAgAgIYBcAcRwN2hCcYoAiDowBcBANDsBEAEAECSALjr+GsKAYwBjFGIfQIwTC4ARGBsd/0t
                                        gHHjRZgLQgMAvrrpz4UPxuECYOUFFwIARH7aD7lf3fkhwLHwBnhrwEQDY5WV93hmHxt3nwCMhS94
                                        bogPLKjwaMxah6xDoa34McCx6UY5GTDpwNgl2l4SZlys+gzA2PiiZ6AwYd8Ecb/ZsV45mRRrYZ1J
                                        J5UbDthk4A2rfxOgAgaAhgEgAvhmzGHMQM8AMLkAoGkA/IgAIYDYxNiBZgFgkgEgLBsHgNMAxCXG
                                        EDQNAJMNYwljCWOpcQA4DcCCjTFFxfETbgwdLhgWajC26LePHS4gFmgwxui3bx0uKBZmMNbot0+d
                                        ySef362NxZid484aRNo16DQJMenAGkS/Neh0DzHpQAjQjwDAZg/3jllRgACw0aQzXVvYOgfMwdjr
                                        W2qHmwgA/faewz3EkwOYwzgBAJUM5g4CoMUEUcgA/Vyx9qeONCcAAOAEAFQyBOB0EwFgggDgAUcA
                                        AAACAJUM5TjdRAAk2NQAsBcIgGSFDABt9yRvAaCSwVzFCQCoZDBHEAB1J4hCBuDKPSFdvDkBQDiB
                                        OYoTALidI04wNxAAWyaIQgbgjr0hVcQ5AQAAJwCgkmEDp5sIABMEAA84AgAAEACoZCjH6SYCIMGm
                                        BYC9QgAkK2QAsGc1PAFAJYO5CAIAlQzmAAKg+gRRyACs3DPCx50TAABwAgAqGRZxuokAMEEA8IAj
                                        AAAAAYBKhnKcbiIATBAAPOAIAABAAKCSoRynmwiABJsSAB5wBECyQgYAe9oDpwsOYH2jH58BwKIG
                                        xjgCwAQBgA572+meQLlFYSZ6rT6sCwIA/tskRtHXxfPXxRiAZgFggmDB5/O1c0qABxwnAGDTFwPA
                                        FfwUADZR37dr7PumIScAYHHPer2dBkCREwCLKDZ/XHuM24YBACYy7gEIACzsvj+MFageACYINhzc
                                        E4xXJwBg4uLegADAgu77wZiBcgFggmBjwb3COF2syu8B8PPABjhUZX2zvpU9AcDCFX2SCRmL867v
                                        weZP2QAwQQDwgLOBXwUM+yfocG1v+/oeEEAAsLGS313oqy3kNqVfX4dKb7U43SS87J8BMEHI9IQ6
                                        jNnl18fnN7AHBQwAExMLBa4VHjScAGBB9/pxzbx+BIAJwt5KnsZpmTk+i49V7EWpAsAEwcKAawgb
                                        90RvAWAhB3OFhgQAKtki7lr2HKMIgJQTxOKKRRz3lEqRunyMOgEAACcAoJKDvE7yXVOnmwgAEwQA
                                        kRr7AccJAAA05I8BsaOSI/9xoBnka3DPvY08bpxuslS2EwATBAB7VLIA8FQEAEH2Sp8BQCVj3Pne
                                        aEgAoJItxCR5YoOMAeADMgB0kObHAZ0AAIATAEhVyR2/N4w3aBUAJggAgtMJAJjAuJcgALAwgzkA
                                        IQNgmCBYnHEPMfbijFsnAGSdJCPBJKbH5j+MLZwAXD/YTRA8ReKe0WkcLhu7R+CLYQKbJJHGxjAm
                                        04ylYQyTdH1bOi7OTRdjmhw8uOcz+Lh45vuk5xN/ljGMfe+ff3BO6xgAdONDgAAgAAAAAQAACAAA
                                        QAAAAAIAABAAAIAAAAAEAAAgAAAAAQAACAAAQAAAAAIAABAAAIAAAAAEAAAgAABAAAAAAgAAEAAA
                                        gAAAAAQAACAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAAIAABAAACAAAAABAAAIAAA
                                        AAEAAAgAAEAAAAACAAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAAACAAAQAACAAAAAAQAACAAAQAAA
                                        AAIAABAAAIAAAAAEAAAgAAAAAQAACAAAQAAAAAIAABAAAIAAAAAEAAAgAAAAAQAAAgAAEAAAgAAA
                                        AAQAACAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAAIAABAAAAAAgAAEAAAIAAAAAEA
                                        AAgAAEAAAAACAAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAAACAAAQAACAAAAABAAAIAAAQAAAAAIA
                                        ABAAAIAAAAAEAAAgAAAAAQAACAAAQAAAAAIAABAAAMDl/hJgAMM46gkHnacUAAAAAElFTkSuQmCC" transform="matrix(1 0 0 1 0.4651 0.3953)">
                                        </image>
                                        </svg>
                                    </div>
                  <div class="table-number textcenter">
                        <span>{{ table_name ? table_name : '' }}</span>
                  </div>
                </div>
              </div>
            </div>
            <div v-if="oredrType == 1" class="cards-container d-flex flex-row flex-wrap">
                        <div class="delivery-cards p-2 ">
                            <div class="d-flex flex-column align-items-center deliverycon">
                                <div class="symbol" style="width: 50px; height: 50px;">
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
                                    RD0ieG1wLmlpZDozNTUzNzgyNjA4QkYxMUVEODAyNEM0MzZCMTREQ0NGOCIgeG1wTU06RG9jdW1l
                                    bnRJRD0ieG1wLmRpZDozNTUzNzgyNzA4QkYxMUVEODAyNEM0MzZCMTREQ0NGOCI+IDx4bXBNTTpE
                                    ZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjM1NTM3ODI0MDhCRjExRUQ4MDI0
                                    QzQzNkIxNERDQ0Y4IiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjM1NTM3ODI1MDhCRjExRUQ4
                                    MDI0QzQzNkIxNERDQ0Y4Ii8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBt
                                    ZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+CrVGUwAAFMJJREFUeNrs3e1ua6cWBdBg+f1f9TwClSqd
                                    9qhN4tjewPoYQ7r/blubDcwJdpIx5/wAAHq5GQIAUAAAAAUAAFAAAAAFAABQAAAABQAAUAAAAAUA
                                    AFAAAAAFAABQAAAABQAAeM/9169fRgHiWvXnOoehheYFwBBA+bD/6X9LKQAFACgY+s++FoUAFACg
                                    aOj/5HUqAqAAAMVD/9FrVwZAAQCKB79bAVAAgObBrwiAAgA0Dn5FABQAoHHwKwKQnN8ECMLfWIAb
                                    AEDYuQ0ANwCA8DdG4AYAEGpuA8ANAAh/jB0oACDAMIagAIDgwlhCWL4DADkCaxR6P/PDdwJAAQDh
                                    vzTwH/1758GxVQJAAQDhfygQx8H3rASAAgCtwz9KCJ4oA0oAKADQKvyjh97YOB5KABzgpwBgb/iP
                                    ZGG36/X66QBQAKB0+GelBIACAMK/+Kn/5PtQAkABgBKG96QEQES+BIjTv+B/5/0Ja3ADAMK/Sfjv
                                    eK+KBSgAIPyVAEABgH5B6L0DCgAEPVkKwDVj4BYAFAAQ/koAoABA3cAzJoACAIFPkoJu39i4BQAF
                                    AJxyjRGgAMD+E6RgOzNWbgFAAQAAFABw+ncLACgAkCDIjB2gAECS0z8xSoBnCgoAOMECKACw5qQo
                                    /N0CgAIAACgA4MSKMQUFAMJwRewZAwoAOKkaW0ABAAAFAMpxNdznFsCzBgUAwoUTgAIAACgA4PSP
                                    sQYFAC7jM2HPHFAAAAAFAIjIxwCgAIAwAlAAAAAFAOALvggICgBCAIBH7oYAWpWIEfh1KXCgAACb
                                    Co4vPUJTPgIAhQBQAICmJUARAAUAcBsAKACAEgAoAIASACgAAIACALgFABQAAEABAAAUALia32p3
                                    LR8DgAIAACgA4BYAQAEAJQBAAYAoJUARAPiCPwdM59uAufjfH4Ev8gFuAABFBVAAoPrpH0ABAJQx
                                    QAEAAAUAAFAAAHbyBUBQAAAABQAAUAAAPuEnAEABAJLx+T8oAACAAgAAKABAOR3+GBMoAACAAgBO
                                    sMYOUAAAnub6HxQAECAACgAQmet/UABAmBmvl7i9AQUAAFAAwC2AcQIUAHjAVbJnBgoAgNM/KACA
                                    gIs2Nk7/oACAUAFQAMAtgNM/oACAEmAsAAUAnC5zh7/nAwoAOPl6/4ACADFPmV1DcAZ/LoACAE7C
                                    wh8UAGBN4HQpAa79QQEAnPyd/kEBALcAlU/Hwh8UAOBBUM6C7wlQAMAtQJPQXF1mnP5BAQAloFHw
                                    C39QAKC8bB8J7Hitwh8UACh/C5DlNmBXURH+oABAyxLgC3WAAgANS4AiACgA0LgE/FkEOpUBxQcU
                                    AKBpGVACYKO7IYCnbwFOBdV88LoqBOn85P0AbgAgTAlwU+A2ABQAUAJQAkABgE4lQBFQAkABALcB
                                    KAGgAIASgBIACgAoASgBoABA3RKgCCgBoACA24BWxWfXr0wGFABwGxDsPSoBoAAARYvAo/e04z0r
                                    AaAAgCIQ9D0oAaAAAEmLwLuf7ysBEJA/BgRngzVqiI1F/z5hDQoAEKgMjI3/nRXvb3748UtQAEAZ
                                    CBP4SgAoAECAQhHpNSkBcJAvAQLVionvGYACAELW6wMUAKBLCXALAAoApNUpxJQAUAAANwGAAgB0
                                    CtSrX7NbAFAAgKaUAFAAgIa3AIACAE6tTUuAWwBQAAAlAPCrgEF4Rn8fgns/Y95gXSsAQLdg8x0D
                                    oV/hGb09jxUAwC2AUKFhGVAAwIb/TBBXKAFuAQR/xWf59JxWAMBmv+3EgfBn+TP98dr0UwBQf1OY
                                    C/+9O4NkXPz6hT+tn68CAII/U6AoATnmBAlKgAIATmjCxZyiYeFTAIBsQeMWwHvkAgoA0L0EeBa0
                                    nAMKALBq05mJXiu0KwEKAJCVWwDFhjfmgwIACKF6YSn8eUgBADKHkVsAeHEtKgCAE6mxpuH88KuA
                                    geyu+jsB/kbAc2NO8gKnAAA7NzbBkTM8PLdz5WpZIfARACCgDpy+EoWR8K/3DKYCAIDgz3kz8DYf
                                    AYBNpcqJuPt3AeamOUH+Of7hBgCc8E6cBF2zw/mCNt0A5G3wWnrv5797AxkfOYI7y+usHi4kmOcK
                                    QN6Nf1q0wn/z5t4pXDv+xIJ9pBkfAdTY+OeHv8cu/Pds7hm+bS/IUNgUgJYbvzJgDqwOxOHZeK24
                                    ASD+pqAMCH+nI0ABaNzYlQHhL2DxPPmHLwEKHwtf8PP98zKeRC5uL+8pbgB6nP7dDAh/p1rADQBu
                                    BoQ/0J0bANwMCH+3AOefH7gBwM2A8Bf+gAKAMiD8hT+wgI8AeDfgfEzw9bhUDv9sfyWw0/sFNwC4
                                    GXDqB1AAUAaEf7/TP6AAoAykD8NK4b/7vVzxlwz9UiAUAChaBiKfbJ38AQWAEn+XfUcZmIWet/AH
                                    FAD+FwpdysBs/pyrhP84OJaKDCgAykCCMuCZeh4R56fvAaAAoAwg/JO+N1AADIEygPBvdOr3MUC/
                                    Z44CIFgsduF/OAic/kEBQBkgWDiaB8+NlTKDAoAygPB3+gcFAGUAwR89/H0PABQAlAHh7+QPCgAo
                                    A/VDsdvfLlg5jsoNCgDKAMIfUABQBogV/rPJ+3z2NZqzKACA4G8U/oACQOKg6R7uwj/GGCs8KAAg
                                    1FuXMUEIydwMAZQ6kQp/pQXcAFAudEbA1yT4AQUABIrwBxQAECaCH1AAAOFf8llUGBfPtuF+oABg
                                    4xH8nZ+RXwhEW34KAIS/ggYNuQEAwS/4QQEAmoe/4IcmfAQAMYNf+Ctq4AYABIngBxQAap04ptd0
                                    lPD3kwAoAIDgB7rwHQAQ/oAbAEDwA24AAAAFAIBP+RIhCgAAoAAAZOD7EbTjS4AA+AjDDQBgkwcU
                                    AABAAQAAFABe5wtHACgAwDa+BwAoAG4BSDZfzBnlChQAmzrKIsYZXuf3AOTceObm/96u048N+Gdj
                                    5KQJuAFoaBZ9TcK/9xwCFAAAQAEAABSA5iJetbv+3894AQoAcKy4AQoAAKAAEJXrfwD+5vcA5OHK
                                    lv8WJ3OCqIcDEmSDGwCwcQANKQA4dQAoABQ+qUX8/B8FClAAgKTlElAAwOmV1vNSoUIBoHTY2uQA
                                    kvNjgPEJWx6Vu2mOAW4AAAA3AIQ9tfI+J3dAAbDBbwtboSP4AQUAEPqAAgAIfkAB4LjhNQl+gM/4
                                    KQABIJSMM+AGABD8gBsAuJbrf+EPuAFgcRgIW8EP4AYAQWVMARQAEP6AAkA5rv+FP4ACIByUEs8X
                                    QAFAaBlHoD0/BQD1w9/ti6IGCkCDjcdmL1DMAUABIITOgTSNM6AAgPAX+kCIPcaXAJ20I51gEf6A
                                    GwBNDs9T8FuHsIobABD+eD64AcDGY0M0jkCHg4YbgPonRvI/S+EPXE4BQDER/kDDvUYBgLiEv8IL
                                    q+bpUABqPExBUS88PFNg6T6jAOAEa9yAfocMPwUAwRam8M/7DD07UgT/77mqADgtAlA/9N0AdHzI
                                    BV+b0z/WjNfOm3wHAGIQ/sIPtu41CgAg/KHhQUMBcGp0oj0fHk7/wHYKAOD0Dw0PjAoAOP17ftAs
                                    /BWAoA9FcIDwh9U5owBAzgKI8Ie3+D0AMUJgvvDP2CTBnIaXc8INQL6ToFNjjTDxHIU/HM0UNwB5
                                    bgJGtckHQh/O7b8KgOAEoQ8N80MBgP0ho+gJfDh+eFQAAOEKjYJfAQCEPTQLfQUACixewQ/2CQUA
                                    EPx9ihvXzOP2z9TvAYBewSn8BQUoAAgIzxbhjwIAVA4T4S/8QQEAJ3+EP935EiA2TuGP+YsbAADh
                                    D24AAKd/wQ8KAAhTBD8oAIDCIvhBAQCEjvEHBQBA4IMCAGzT6fpf0IMCkHJztnkhXAEFoOGJTBlA
                                    +ANH+EVA58L/1f8fCH9AASgS/koAAApA0/AHAAVAcQAABUCIg7kHKAAAgAIAXMVPAIACAAAh+ahL
                                    ATAxAeyxvMJvAgRsrns/+hBguAEACFR85qb/DigATk/HTyLAnoDeVTCwzyoAAE7poAAAKBSgAITl
                                    WgqENvZZBcCGAYDwVwAAAAWAoNyEAE7/CoDQMzkBhL8CAADCXwHAYgHrAM9RATBJAesb464ApOFL
                                    byA4hBEKAIDwVwIczuLz54BrbzhArHU4hBMKgIYJCqlxZu3+Oo3113wEAAAKAIRp7kBvV53c7UcK
                                    QMiQczUFgAIAAA5JCgAWHcAVfAygAAhZAHslCoA2CYACAAAObgoAAMTgYwAFoEyLHMYJAAUAgGfK
                                    9Z//cwvgYPISfwuA7xabxQL7Qn3XP+s6HQUgcYsFeob9qv++fUkBIPjCBewbO15j1EJwxc2kvxCo
                                    ALBpU7HQEPr5X791rAAAUDT0f/LeFAEFwOJ+kcUD9oUq7/fUfuYLygqAhWyhgf3CrcDLr739gexu
                                    0QLYQ5oWAQXAQt12msYmieenCKAAWKRtNoVhLmFPUQQuPlB5NgqASYC5hLngRoAuBcDi3KdD0zaf
                                    MB/6FYH2XwS8W5jYmMB8ELj93BJNHIvTxmqzx/5irH9TJooXgEoL0wZjTmFdYtzDuJsc29+X1mpe
                                    YT5cfeqdicffnqgAtNmgM5aACl8EFP5kmAtj4T83Az8PJaBxAej4+7SH92x+0X4ujMP/rRnouSgB
                                    DQtA183ZhDe/6DcXoq35EWh8TuyJrffhe/PFqATY8DEXuoV+5DLw7PcC/EbAN9waLkYbU+1NDKKs
                                    sZF43YzDr19GFC0AHmzfMZnGlAZrK3PwR3o/1vBidw/zpROuiWnTxxx4df/IXAROFHm3j8kLgD/N
                                    a6KD8FcE7I3NCkDFb96u+uJJ9Ime4Qs3M9lcql62K7//7qG0swgoAQvcCi3Gzybnys+uRsExE1CP
                                    5xOYC2eKkI/2EhWAk1++GcknvokeZ9xs9sqlU3+cdWJvTFAAZtHJpwTY0OgZ/uZDnIJkbwxcAHZ/
                                    BjcKT/pZdIHP4GNloxf+5oOypAAEDayIE8xNgBMMtcJfkMVdS/bFYAVg1+dvo+GEN9mFP/vDHyVA
                                    AQgU/p0n/Cz2HqeNAOGvBFj759wTPACLEad/zIMa4yqwC90ACP++twBQ7fQv/BUsBSBAGFX48o0S
                                    4Fkh/DHW5QqAz9+UgCjfA1CIsOcYczbfAJgUSgBkP/0LIvu9AhAgeIaJrgTYhBD+1h8xC4DwVwKu
                                    fk9KDIIHktwAWIhKAGQ+/Qt/ZYwnC4ArOCUAhD9KQBH3Q4uw+wMfhQL7ivdyciwUJyGDfdENgIXo
                                    tATmM0qaArBqEXrAa8fBpgn2HQh3A2AR1iwBniuR57D5aV/khQJgESoBAEpAswIgQJQAcPqHpjcA
                                    FqES4BljTVH1+bWeIzcNXAmAQGvVXEV+FLsBQAkAwQGNCoBF2GvcPG9zDszNxAVgemhluQWgw/y0
                                    90CAGwDibWIz6evGM8McZWEB0MCVAMwxp39wA4ASgLkF5mv1AqCBKwEWao+5NIo+I/MO8+UJd3Mg
                                    1WRdEdjTQrDBHeY2itP7oAKgUSkBQgxlB3q4aeA2ukVzwIYMkKAA2PCVgKhFUDmtzfNF1hQoAFgE
                                    FirmGTQsAPOP/+FEBkDwArDqS2UKQd6TT7RnZg4BV+997feVXR8BTKWgbQlwPcvKOWZ+QfAC4JbA
                                    TYC2DqAAKATNSoBTGpBlz1MAFAILIuDp2zxAAECDAvCoEAiDniUAwL7WrAC4JchdApzWABQAtwSJ
                                    S4DGjueIfU4BcEtg47ZYAbIWgG6bcqdCUPX7AIocyiRcdAPQeTFV/9jAlwIB+LIAaNS1bwkilYBx
                                    8L8NwCcF4PfmrAjULARuAgDsYf+4PxEWNvrvxyLLn+edhRaQOWkNAhcXgJ+UAgvw+/GIWgiGZwfA
                                    /Y1/digCaQuBEgCgAHCoEJwuBUoAgAJAkFKwuxAoAQAKAAoBAArA3lPodyGoEKwtBW4BABSAEBSC
                                    50rBuGjMjTOAAqAQNCwESgCAApCqECgFj8diPDG2xhLopO13re5FH6AQe/2WQAkAUAAUAoUAwOlf
                                    Aaj1kJUCYwGgAGh+QhDA6V8BMBmUAgDBrwAsNT9i/+U8hQBA6CsAJpFCYLERzDRfPTvOFIDOPzbm
                                    YwOoEUKCJF/44wbALQEAPOumCW4pBH/+r1sBAnMOz90NAB8+NoCIfAyAAvBGqAmx60qBsQSqFy7c
                                    AGjgCgEAnQsAPy8ESgH8f428uyYcQvKc/j2nC9wKTozOpcBrAmB7AbD5A06n4AbAAmw2Tgog5iD2
                                    dwUAGy8IKew3nQrAsABTbVBX/JIiixGwryfkpwB4FOZT8JNsDl8RNH4iIO6hhcAFwAKs1aI9A4CC
                                    on8HwJXRuvEQ7GD/MY4KQOhTo8kDKLd4rs1uAHD6B6dX40eyAuAWwPuHCqdF68+hRQEQgiXet4UE
                                    9h/jxfICMEwq7xcK3ALgOSoAQjH1+7SQwN5jnNhWAIYJJvyhyOlRuO0dH/tWgRsAJcD7AiVA+Av/
                                    hgVg5YSbhRbPqvdiIYESYDw4VgCGyXfk9Qt/cAuZbf+ybxW8AVhdAqbFYxGBEuDkT7wCsCOUZqKF
                                    Y/GAEPS+HVyOuBefmKPRorGI4GfrYi5c1x3WnVtLNwApHnKkU/bO12IRwZn14UeU7VtuAA428UeT
                                    dhRZLBYRxA3JUfR9oQCkLAG7ysA8PJ7A+b2n0kcCc9PzoFkBOFUCvpvYI9jCsIAg796TuQj4yFIB
                                    KF8CIoe6BQQ19p5MRWBuHn8OuQVbiBg3qLyGIv/47+7XZu9SAEwI4wXt1lLXn1CydwVyD7wQfePU
                                    AoLda6ral5J/8t+1dykAFqPgB+vrI86XksfCf7f9i/C/CVAJsHig674zE71W+1dCtySTpvvEMQYg
                                    rCKf7IW/AmACed+geGMPy+CedCJNiwbYuBZ9FGkPcwOgmXtvIMwwXm4A3AhYMNAt1NwG2MfcADg1
                                    O/GDkMO4uAGINgGnhQK4DbCf0aMARC4DFgkoAsIfBeDwJPX3rYGr1/ts9n5RAEpN3mkhAG4D7HcK
                                    gGIA8M4+4ieUUAAA3AoIfhQAALcCQh8FAKBlGThdCAS+AgBAg0Ig8Pl3Mszp91gAQDc3QwAACgAA
                                    oAAAAAoAAKAAAAAKAACgAAAACgAAoAAAAAoAAKAAAAAKAACgAAAA7/lLgAEAAvBCG9O0l6EAAAAA
                                    SUVORK5CYII=" transform="matrix(1 0 0 1 -0.0233 0.3488)">
                                    </image>
                                        </svg>
                                </div>
                                <div class="order-no">  <span class="light">Order #: </span><span class="order-id heavy">{{ orderId }}</span></div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="content_table">
                      <div class="barcode-search-container mb-2">
                        <input 
                        type="text" 
                        v-model="barcodeQuery" 
                        ref="barcodeInput" 
                        placeholder="Scan or enter barcode..."
                        class="barcode-input"
                        @click="openNumericKeypad('barcode')"
                      />
                        <button 
                          class="clear-barcode-btn" 
                          @click="clearBarcodeSearch"
                          v-if="barcodeQuery"
                        >
                          ×
                        </button>
                      </div>
                      <div 
                      class="barcode-results" 
                      v-if="showBarcodeResults && barcodeProducts.length > 0"
                    >
                      <div 
                        v-for="product in barcodeProducts" 
                        :key="product.id" 
                        class="barcode-result-item"
                        @click="addBarcodeProduct(product)"
                      >
                        {{ product.name }} - {{ product.barcode }} ({{ product.price }} AED)
                      </div>
                    </div>  
                      <div class="center-panel d-flex flex-column justify-content-between ">
                            <div class="">
                                <div class="table_header d-flex flex-row ">
                                    <div class="itemcell cell" style="font-size: 16px;font-weight: 700;">ITEM</div>
                                    <div class="ratecell cell" style="font-size: 16px;font-weight: 700;">RATE</div>
                                    <div class="qtycell cell" style="font-size: 16px;font-weight: 700;">QTY</div>
                                    <div class="totalcell cell" style="font-size: 16px;font-weight: 700;">TOTAL</div>
                                </div>
                                <!-- loop backend data to get table content rows-->
                                <div v-for="(item, index) in orderItems" :key="index" class="table_row d-flex flex-row">
       <div class="itemcell cell">
  {{ item.name }}
  <!-- Show note if it exists -->
  <div v-if="item.note" class="note-text" style="color: red; font-size: 12px;">
    {{ item.note }}
  </div>
  <!-- Show customizations if they exist -->
  <!-- <div v-if="item.customizations && item.customizations.length > 0" class="customizations-text" style="font-size: 12px; color: #555;">
    <div v-for="(custom, index) in item.customizations" :key="index">
      + {{ custom.name }} ({{ custom.price }} AED)
    </div>
  </div> -->
</div>
        <div class="ratecell cell">{{ formatPrice(item.price) }}</div>
        <div class="qtycell cell d-flex flex-column flex-lg-row justify-content-center justify-content-lg-between align-items-center">
          <span class="plus" @click="increaseQuantity(item)">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 512 512" fill="#88DD86"><!--! Font Awesome Free 6.1.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2022 Fonticons, Inc. --><path d="M0 256C0 114.6 114.6 0 256 0C397.4 0 512 114.6 512 256C512 397.4 397.4 512 256 512C114.6 512 0 397.4 0 256zM256 368C269.3 368 280 357.3 280 344V280H344C357.3 280 368 269.3 368 256C368 242.7 357.3 232 344 232H280V168C280 154.7 269.3 144 256 144C242.7 144 232 154.7 232 168V232H168C154.7 232 144 242.7 144 256C144 269.3 154.7 280 168 280H232V344C232 357.3 242.7 368 256 368z"/></svg>
          </span>
          <span class="qtycontent">{{ item.quantity }}</span>
          <span class="minus" @click="decreaseQuantity(item)">
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 512 512" fill="#E91C0C"><!--! Font Awesome Free 6.1.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2022 Fonticons, Inc. --><path d="M0 256C0 114.6 114.6 0 256 0C397.4 0 512 114.6 512 256C512 397.4 397.4 512 256 512C114.6 512 0 397.4 0 256zM168 232C154.7 232 144 242.7 144 256C144 269.3 154.7 280 168 280H344C357.3 280 368 269.3 368 256C368 242.7 357.3 232 344 232H168z"/></svg>
          </span>
        </div>
        <div class="totalcell cell">
          <span class="total">{{ (item.price * item.quantity).toFixed(2) }}</span>
          <span 
              class="customize" 
              id="customize1" 
              @click="customizeItem(item)" 
              data-toggle="modal" 
              data-target="#customizedish"
            >
              <svg 
                style="background-color:#E3655B; padding:2.5px; border-radius:5px;" 
                width="23.05px" 
                viewBox="0 0 24 24" 
                fill="white"
              >
                <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z"/>
              </svg>  
            </span>
        </div>
      </div>
      <div class="toast" v-if="showToast">
  {{ toastMessage }}
</div>
                            </div>
                            <!-- this div to streatch table borders-->

                            <div class="grow d-flex flex-row ">
                                <div class="itemcell" ><span style="visibility: hidden;">1</span></div>
                                <div class="ratecell"><span style="visibility: hidden;">1</span> </div>
                                <div class="qtycell"><span style="visibility: hidden;">1</span></div>
                                <div class="totalcell"><span style="visibility: hidden;">1</span></div>
                            </div>
                            
                            <div class="table_footer d-flex flex-row justify-content-between">
                                <div class="d-flex flex-column p-2 justify-content-center">
                            <div class="d-flex flex-column flex-lg-row">
                            <div> NET TOTAL:</div>
                            <div>{{ netTotal.toFixed(2) }}<span class="currency"> AED</span></div>
                            </div>
                            <div class="d-flex flex-column flex-lg-row">
                              <div> TAX:</div>
                            <div>({{ tax.toFixed(2) }}<span class="currency"> AED</span>)</div>
                              <!-- <div>{{ totalTaxPercentage() }}% ({{ tax.toFixed(2) }}<span class="currency"> AED</span>)</div> -->
                            </div>

                        </div>
                                <div style="position: relative;">
                                    <div class="leftborder"></div>
                                </div>
                                
                                <div class="d-flex flex-column flex-lg-row p-2 align-items-center">
      <div class="d-flex flex-column mr-0 mr-lg-2">
    <div class="">DISCOUNT:</div>
    <div class="d-flex flex-row">
        <div class="d-flex">
            <input 
                type="text" 
                id="first" 
                v-model="firstvalue"
                @input="validateNumber('firstvalue')"
                :disabled="!!secondvalue"
            >
            <label class="white" for="first">#</label>
        </div>
        <div class="d-flex">
            <input 
                type="text" 
                id="second" 
                v-model="secondvalue"
                @input="validateNumber('secondvalue')"
                :disabled="!!firstvalue"
            >
            <label class="white" for="second">%</label>
        </div>
    </div>
</div>
                                    <div class="notefooter d-flex flex-row" @click="openNotesModal">
                                        <span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 6.1.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2022 Fonticons, Inc. --><path d="M368.4 18.34C390.3-3.526 425.7-3.526 447.6 18.34L493.7 64.4C515.5 86.27 515.5 121.7 493.7 143.6L437.9 199.3L312.7 74.06L368.4 18.34zM417.4 224L371.4 377.3C365.4 397.2 350.2 413 330.5 419.6L66.17 508.2C54.83 512 42.32 509.2 33.74 500.9L187.3 347.3C193.6 350.3 200.6 352 207.1 352C234.5 352 255.1 330.5 255.1 304C255.1 277.5 234.5 256 207.1 256C181.5 256 159.1 277.5 159.1 304C159.1 311.4 161.7 318.4 164.7 324.7L11.11 478.3C2.809 469.7-.04 457.2 3.765 445.8L92.39 181.5C98.1 161.8 114.8 146.6 134.7 140.6L287.1 94.6L417.4 224z"/></svg></span>
                                        <span>Note</span>
                                    </div>
                                </div>
                                <div style="position: relative;">
                                    <div class="leftborder"></div>
                                </div>
                                
                                <div class="d-flex flex-column p-2 justify-content-center">
    <div> Grand TOTAL: </div>
    <div>{{ grandTotal.toFixed(2) }}<span class="currency"> AED</span></div>
  </div>

                            </div>
                            
                        </div>

                        <!-- <button type="button" class="btn btn-primary" data-toggle="modal" data-target="#customizedish">
                                Launch Popup
                            </button> -->
   <div class="modal fade" id="customizedish" tabindex="-1" role="dialog">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">CUSTOMIZE: {{ selectedItem?.name }}</h5>
      </div>
      <div class="modal-body1 d-flex flex-column justify-content-between">
        <!-- Customizations Section -->
        <div v-if= "availableCustomizations" class="customizations-section mb-3">
          <h6>Available Customizations:</h6>
          <div class="customization-options">
  <div v-for="customization in availableCustomizations" :key="customization.id" class="customization-option">
    <div class="form-check">
      <input 
  class="form-check-input" 
  type="checkbox" 
  :id="'customize-' + customization.id"
  v-model="customization.isSelected"
  @change="updateCustomizationPrice(customization, $event)"
>
      <label class="form-check-label" :for="'customize-' + customization.id">
        {{ customization.languages[0]?.name }} (+{{ customization.price }})
      </label>
    </div>
  </div>
</div>
        </div>
        
        <!-- Notes Section -->
        <div class="notes-section mb-3">
          <label for="item-notes" class="form-label">Special Instructions:</label>
          <textarea 
            id="item-notes" 
            class="form-control" 
            rows="3" 
            v-model="selectedItem.note"
            placeholder="Add any special instructions here...">
          </textarea>
        </div>
        
        <div class="buttonsrow">
          <div class="d-flex flex-row justify-content-between">
            <div class="clear" @click="clearCustomizations"><span>CLEAR</span></div>
            <div class="ml-auto d-flex flex-row">
              <div class="cancle" data-dismiss="modal"><span>CANCEL</span></div>
              <div class="done" @click="saveCustomizations" data-dismiss="modal"><span>DONE</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
                        <!-- Add this anywhere in your template -->
<div class="modal fade" id="orderNotesModal" tabindex="-1" role="dialog">
  <div class="modal-dialog" role="document">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">ORDER NOTES</h5>
      </div>
      <div class="modal-body1 d-flex flex-column justify-content-between">
        <div class="notes-section mb-3">
          <label for="order-notes" class="form-label">Special Instructions for the whole order:</label>
          <textarea 
            id="order-notes" 
            class="form-control" 
            rows="3" 
            v-model="orderNote"
            placeholder="Add any special instructions for the entire order...">
          </textarea>
        </div>
        
        <div class="buttonsrow">
          <div class="d-flex flex-row justify-content-between">
            <div class="clear" @click="clearOrderNote"><span>CLEAR</span></div>
            <div class="ml-auto d-flex flex-row">
              <div class="cancle" data-dismiss="modal"><span>CANCEL</span></div>
              <div class="done" @click="saveOrderNote" data-dismiss="modal"><span>DONE</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
                        <!-- <div class="line2">
                        </div>
                        <div class="line3"></div>
                        <div class="line1"></div> -->
                    </div>
                </div>
                
                   
                <div class="right_panel">
  <div v-if="oredrType == 2" class="right right-split d-flex flex-column justify-content-center align-items-center" @click="splitTable">
    <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
    </svg>
    <div class="txt">Split</div>
  </div>

  <!-- Combine Table button -->
  <div v-if="oredrType == 2" class="right right-combine d-flex flex-column justify-content-center align-items-center" @click="combineTables">
    <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="2" ry="2"></rect>
      <line x1="7" y1="2" x2="7" y2="22"></line>
      <line x1="17" y1="2" x2="17" y2="22"></line>
    </svg>
    <div class="txt">Combine</div>
  </div>
                    <div class="right right1 d-flex flex-column justify-content-center align-items-center" @click="showCustomerModal">
                        <svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="66" height="39" viewBox="0 0 66 39" fill="none">
                            <rect width="66" height="39" fill="url(#pattern0)"/>
                            <defs>
                            <pattern id="pattern0" patternContentUnits="objectBoundingBox" width="1" height="1">
                            <use xlink:href="#image0_2_63" transform="translate(0 -0.358974) scale(0.00195312 0.00330529)"/>
                            </pattern>
                            <image id="image0_2_63" width="512" height="512" xlink:href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAAyFpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdpbj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNS1jMDE0IDc5LjE1MTQ4MSwgMjAxMy8wMy8xMy0xMjowOToxNSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RSZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpDcmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIChXaW5kb3dzKSIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDo0Q0NDRTdENDA4QkYxMUVEQTkyRkMyNjdDNzJBREU4NiIgeG1wTU06RG9jdW1lbnRJRD0ieG1wLmRpZDo0Q0NDRTdENTA4QkYxMUVEQTkyRkMyNjdDNzJBREU4NiI+IDx4bXBNTTpEZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjRDQ0NFN0QyMDhCRjExRURBOTJGQzI2N0M3MkFERTg2IiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjRDQ0NFN0QzMDhCRjExRURBOTJGQzI2N0M3MkFERTg2Ii8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBtZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+yynrpwAADkVJREFUeNrs3Wty2zYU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"/>
                            </defs>
                        </svg>
                        <div class="txt">Dine in</div>
                    </div>
 
                      <RestaurantCustomerModal 
                      ref="customerModal"
                      v-if="showModal"
                      @submit="handleCustomerSubmit"
                      @close="closeModal"
                    />
                    <div class="right right2 d-flex flex-column justify-content-center align-items-center" @click="takeawayOrder">
                        <img class=""  src="../assets/Takeaway 1.png" alt="Takeaway">
                            
                        <div class="txt">Takeaway</div>
                    </div>
                    <div class="right right3 d-flex flex-column justify-content-center align-items-center" @click="openPopup">
                        <img class=""  src="../assets/Delivery 1.png" alt="Delivery">
                        <div class="txt">Delivery</div>
                    </div>
                    <div v-if="oredrType" class="right right8 d-flex flex-column justify-content-center align-items-center" @click="saveOrder">
    <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 52 52" fill="none">
        <path d="M43.5714 1H8.42857C4.30714 1 1 4.30714 1 8.42857V43.5714C1 47.6929 4.30714 51 8.42857 51H43.5714C47.6929 51 51 47.6929 51 43.5714V8.42857C51 4.30714 47.6929 1 43.5714 1ZM38.7143 21.2857L21.2857 38.7143C20.5 39.5 19.2143 39.5 18.4286 38.7143L13.2857 33.5714C12.5 32.7857 12.5 31.5 13.2857 30.7143L15.3571 28.6429C16.1429 27.8571 17.4286 27.8571 18.2143 28.6429L19.8571 30.2857L33.7857 16.3571C34.5714 15.5714 35.8571 15.5714 36.6429 16.3571L38.7143 18.4286C39.5 19.2143 39.5 20.5 38.7143 21.2857Z" stroke="white" stroke-width="2"/>
    </svg>
    <div class="txt">SAVE</div>
</div>
<div v-if="oredrType" class="right right9 d-flex flex-column justify-content-center align-items-center" @click="printOrder">
    <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 52 52" fill="none">
        <path d="M43.5714 13H8.42857C5.98571 13 4 14.9857 4 17.4286V38.1429H8.42857V43.5714H43.5714V38.1429H48V17.4286C48 14.9857 46.0143 13 43.5714 13ZM39.1429 38.1429H12.8571V30.7143H39.1429V38.1429ZM39.1429 26H12.8571V21.5714H39.1429V26ZM43.5714 21.5714H48V17.4286C48 16.0857 46.9143 15 45.5714 15H43.5714V21.5714Z" stroke="white" stroke-width="2"/>
    </svg>
    <div class="txt">PRINT</div>
</div>
 <div v-if="oredrType" class="right right10 d-flex flex-column justify-content-center align-items-center" @click="showCancelDialog">
    <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 52 52" fill="none">
      <path d="M26 4C14.9543 4 6 12.9543 6 24C6 35.0457 14.9543 44 26 44C37.0457 44 46 35.0457 46 24C46 12.9543 37.0457 4 26 4ZM35.4286 30.5714L30.5714 35.4286L26 30.8571L21.4286 35.4286L16.5714 30.5714L21.1429 26L16.5714 21.4286L21.4286 16.5714L26 21.1429L30.5714 16.5714L35.4286 21.4286L31.1429 26L35.4286 30.5714Z" stroke="white" stroke-width="2"/>
    </svg>
    <div class="txt">CANCEL</div>
  </div>
  <div v-if="showCancelPopup" class="modal-overlay">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h5>Cancel Order</h5>
          <button @click="showCancelPopup = false" class="close-btn">&times;</button>
        </div>
        <div class="modal-body">
          <textarea 
            v-model="cancelReason" 
            placeholder="Please enter the reason for cancellation..."
            class="reason-input"
          ></textarea>
        </div>
        <div class="modal-footer">
          <button @click="showCancelPopup = false" class="btn btn-secondary">Cancel</button>
          <button @click="confirmCancel" class="btn btn-danger">Confirm Cancellation</button>
        </div>
      </div>
    </div>
  </div>
                    <DeliveryPopup 
                    v-if="showPopup" 
                      @close="closePopup"
                      @submit="handleDeliverySubmit"
                    />
                    <PaymentPopup 
                      v-if="showpayPopup" 
                      @close="closePayPopup"
                      @payment-success="handlePaymentSuccess"
                      @payment-error="handlePaymentError"
                      :grandTotal="grandTotal"
                      :orderId="orderId"
                    />
                    <DriversPopup 
                      v-if="showdriversPopup" 
                      @close="closePopup"
                      @submit="handleAssignDriver"
                    />
                    <div v-if="oredrType" class="right right7 d-flex flex-column justify-content-center align-items-center" @click="openPayPopup">
                        <svg xmlns="http://www.w3.org/2000/svg" class="dollarsign" width="27" height="48" viewBox="0 0 320 512"><!--! Font Awesome Free 6.1.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2022 Fonticons, Inc. --><path d="M160 0C177.7 0 192 14.33 192 32V67.68C193.6 67.89 195.1 68.12 196.7 68.35C207.3 69.93 238.9 75.02 251.9 78.31C268.1 82.65 279.4 100.1 275 117.2C270.7 134.3 253.3 144.7 236.1 140.4C226.8 137.1 198.5 133.3 187.3 131.7C155.2 126.9 127.7 129.3 108.8 136.5C90.52 143.5 82.93 153.4 80.92 164.5C78.98 175.2 80.45 181.3 82.21 185.1C84.1 189.1 87.79 193.6 95.14 198.5C111.4 209.2 136.2 216.4 168.4 225.1L171.2 225.9C199.6 233.6 234.4 243.1 260.2 260.2C274.3 269.6 287.6 282.3 295.8 299.9C304.1 317.7 305.9 337.7 302.1 358.1C295.1 397 268.1 422.4 236.4 435.6C222.8 441.2 207.8 444.8 192 446.6V480C192 497.7 177.7 512 160 512C142.3 512 128 497.7 128 480V445.1C127.6 445.1 127.1 444.1 126.7 444.9L126.5 444.9C102.2 441.1 62.07 430.6 35 418.6C18.85 411.4 11.58 392.5 18.76 376.3C25.94 360.2 44.85 352.9 60.1 360.1C81.9 369.4 116.3 378.5 136.2 381.6C168.2 386.4 194.5 383.6 212.3 376.4C229.2 369.5 236.9 359.5 239.1 347.5C241 336.8 239.6 330.7 237.8 326.9C235.9 322.9 232.2 318.4 224.9 313.5C208.6 302.8 183.8 295.6 151.6 286.9L148.8 286.1C120.4 278.4 85.58 268.9 59.76 251.8C45.65 242.4 32.43 229.7 24.22 212.1C15.89 194.3 14.08 174.3 17.95 153C25.03 114.1 53.05 89.29 85.96 76.73C98.98 71.76 113.1 68.49 128 66.73V32C128 14.33 142.3 0 160 0V0z"/></svg>
                        <div class="txt">Pay</div>
                    </div>
                    <div class="right right4 d-flex flex-column justify-content-center align-items-center" @click="openNotesModal">
                    <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 52 52" fill="none">
                      <path d="M35.8214 33.1429H51V3.67857C51 2.1942 49.8058 1 48.3214 1H3.67857C2.1942 1 1 2.1942 1 3.67857V48.3214C1 49.8058 2.1942 51 3.67857 51H33.1429V35.8214C33.1429 34.3482 34.3482 33.1429 35.8214 33.1429ZM50.2188 39.2813L39.2813 50.2188C38.779 50.721 38.0982 51 37.3839 51H36.7143V36.7143H51V37.3951C51 38.0982 50.721 38.779 50.2188 39.2813Z" stroke="white" stroke-width="2"/>
                    </svg>
                    <div class="txt">NOTES</div>
                  </div>
                    <div class="right right5 d-flex flex-column justify-content-center align-items-center" @click="handleLogout"
                    style="cursor: pointer;">
                        <img class=""  src="../assets/power-off 1.png" alt="log out">
                        <div class="txt txt1">Logout</div>
                    </div>
                    <div class="right right6 d-flex flex-column justify-content-center align-items-center">
                        <img class=""  src="../assets/ClosePOS 1.png" alt="END SESSION">
                        <div class="txt txt1">END SESSION</div>
                    </div>
                </div>
                
            </div>
                <NumericKeypad ref="numericKeypad" @input="handleKeypadInput" @close="closeKeypad" />

        </div>
    </body>
</template>


<script>
import RestaurantCustomerModal from './table_details_component.vue';
import DeliveryPopup from "./delivery_process_component.vue";
import PaymentPopup from "./payment_popup.vue";
import DriversPopup from "./drivers_popup_component.vue";
import PosAppHeader from "./pos_header_component.vue";
import NumericKeypad from './NumericKeypad.vue';
  import { BASE_API_URL } from '@/config'; 
  import $ from 'jquery';
  import axios from 'axios';
export default {
  components: { 
    NumericKeypad,
    DeliveryPopup,
    PaymentPopup,
    DriversPopup,
    PosAppHeader,
    RestaurantCustomerModal
  },
    data() {
  return {
    formData: {
      tableNumber: '',
      customerCount: 1,
      reserved_at: new Date().toISOString().slice(0, 16) 
    },
    barcodeQuery: '',
    barcodeProducts: [], 
    showCancelPopup: false,
    cancelReason: '',
    showBarcodeResults: false,
    selectedCustomizations: [],
    availableCustomizations: [], 
    originalPrice: 0,
    tableData: null,
    addressDetails: {},
    hotkeys: [],
    categories: [],
    activeTab: 'hotkeys', 
    searchQuery: '',
    loading: true,
    secondvalue: '',
    firstvalue: '',
    ordernet: '',
    orderNote: '',
    showNotesModal: false,
    error: null,
    showLinks: false,
    showPopup: false,
    showpayPopup: false,
    showdriversPopup: false,
    showModal: false,
    shouldResetModal: false,
    orderItems: [], 
    categoryProducts: [],
    selectedCategoryId: null,
     showToast: false,
    toastMessage: '',
    orderId: '',
    tableId: '',
    table_name: '',
    oredrType: '',
    selectedOrderTotal: '',
    selectedItem: {
      id: null,
      name: '',
      price: 0,
      quantity: 1,
      customizations: [],
      note: ''
    },
  };
},
watch: {
    secondValue() {
      this.updateGrandTotal();
    }
  },
methods: {
  handleGlobalKeyDown(e) {
  if (e.ctrlKey || e.altKey || e.metaKey || 
      [16, 17, 18, 20, 91, 93].includes(e.keyCode)) {
    return;
  }
  
  if (document.activeElement.tagName === 'INPUT' && 
      document.activeElement !== this.$refs.barcodeInput) {
    return;
  }
  
  if (![13, 9, 27].includes(e.keyCode)) {
    e.preventDefault();
  }
  
  this.processBarcodeInput(e.key);
},
 processBarcodeInput(key) {
  if (key === 'Enter') {
    this.submitBarcode();
    return;
  }
  
  if (key === 'Backspace') {
    this.barcodeQuery = this.barcodeQuery.slice(0, -1);
  } else if (/^[0-9a-zA-Z]$/.test(key)) {
    this.barcodeQuery += key;
  }
  
  // Trigger search after each keypress
  this.searchByBarcode();
},
   splitTable() {
    if (this.oredrType != 2) {
      return;
    }
    
    console.log('Splitting table...');
  this.$router.push({ name: "SplitTableComponent", params: { orderId: this.orderId} });

  },
  openNumericKeypad(field) {
    if (field === 'barcode') {
      this.$refs.numericKeypad.inputValue = this.barcodeQuery;
      this.currentInput = 'barcode';
      this.$refs.numericKeypad.show();
    }
  },
    async searchByBarcode() {
    if (!this.barcodeQuery) return;
    
    try {
      const token = localStorage.getItem('authToken');
      const response = await axios.get(
        `${BASE_API_URL}/api/products?barcode=${this.barcodeQuery}`,
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        }
      );
      
      if (response.data.data.length > 0) {
        this.barcodeProducts = response.data.data;
        this.showBarcodeResults = true;
      } else {
        this.$toast.error('No products found with this barcode');
      }
    } catch (error) {
      console.error('Barcode search error:', error);
      this.$toast.error('Failed to search by barcode');
    }
  },
  
    closeKeypad() {
      this.$refs.numericKeypad.hide();
    },
  clearBarcodeSearch() {
    this.barcodeQuery = '';
    this.barcodeProducts = [];
    this.showBarcodeResults = false;
  },
  
  addBarcodeProduct(product) {
    this.addToOrder(product);
    this.clearBarcodeSearch();
  },
  
  handleKeypadInput(value) {
    this.keypadValue = value;
    
    if (this.currentInput === 'barcode') {
      this.barcodeQuery = value;
      this.searchByBarcode();
    } 
  },
  combineTables() {
    if (this.oredrType != 2) {
      return;
    }
           this.$router.push({ name: "MergeTableComponent", params: { orderId: this.orderId, tableId: this.tableId} });
    console.log('Combining tables...');
  },
updateCustomizationPrice(customization, event) {
  const isNowSelected = event.target.checked;
  
  // Update in selectedItem
  const mainCustomization = this.selectedItem.customizations.find(
    c => c.id === customization.id
  );
  
  if (mainCustomization) {
    mainCustomization.isSelected = isNowSelected;
    this.selectedItem.price = this.calculateItemPrice(this.selectedItem);
  }
  
  // Update in orderItems
  const orderItemIndex = this.orderItems.findIndex(
    item => item.id === this.selectedItem.id
  );
  
  if (orderItemIndex !== -1) {
    this.orderItems[orderItemIndex] = {
      ...this.selectedItem
    };
  }
},
showCancelDialog() {
      this.cancelReason = ''; // Reset reason
      this.showCancelPopup = true;
    },
    async confirmCancel() {
      if (!this.cancelReason.trim()) {
        alert('Please enter a cancellation reason');
        return;
      }

      try {
        this.$root.isLoading = true;
        const token = localStorage.getItem('authToken');
        const orderId = this.orderId;
        
        await axios.put(
          `${this.$BASE_API_URL}/api/orders/cancel/${orderId}`,
          { cancel_reason: this.cancelReason }, // Send reason with request
          {
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            }
          }
        );

        this.showCancelPopup = false;
        this.$toast.success('Order cancelled successfully');
        // Optionally refresh order data or redirect
      } catch (error) {
        console.error('Order cancellation failed:', error);
        this.$toast.error(error.response?.data?.message || 'Failed to cancel order');
      } finally {
        this.$root.isLoading = false;
      }
    },
async printOrder() {

    if (!this.checkItemsBeforeAction()) return;
  
  try {
    // 3. Mark order as printed via API
    const token = localStorage.getItem('authToken');
    const orderId = this.orderId; 
    console.log(orderId);
    
    await axios.put(
  `${BASE_API_URL}/api/orders/${orderId}/print`,
  {}, 
  {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  }
);




    // 4. Prepare print content after successful API call
    const now = new Date();
    const printedDate = now.toLocaleString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).replace(',', '');

    const branchName = localStorage.getItem('branchName') || 'Silicon Oasis, Dubai-UAE';
    
    // Determine order type text
    let orderTypeText = '';
    switch(this.oredrType) {
      case 1: orderTypeText = 'Delivery Order'; break;
      case 2: orderTypeText = 'Dine-In Order'; break;
      case 3: orderTypeText = 'Takeaway Order'; break;
      default: orderTypeText = 'Order';
    }

    // 5. Generate printable HTML
    const printContent = `
      <html>
        <head>
          <title>Order Invoice</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 0; padding: 20px; }
            .invoice-container { max-width: 800px; margin: 0 auto; }
            .header { display: flex; flex-direction: column; align-items: center; margin-bottom: 20px; border-bottom: 1px solid #eee; padding-bottom: 20px; }
            .logo { height: 80px; margin-bottom: 10px; }
            .header-text { text-align: center; }
            h1 { margin: 0 0 5px 0; color: #333; text-align: center; }
            .order-type { font-size: 1.2em; font-weight: bold; margin-bottom: 10px; color: #E3655B; text-align: center; }
            .invoice-info { display: flex; justify-content: space-between; margin-bottom: 20px; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
            th, td { border: 1px solid; padding: 12px; text-align: left; }
            th { background-color: #f2f2f2; font-weight: bold; }
            .total-row { font-weight: bold; }
            .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #eee; font-size: 12px; text-align: center; color: #666; }
            .footer p { margin: 5px 0; }
            .note { margin-top: 20px; padding: 10px; background-color: #f9f9f9; border-left: 4px solid #E3655B; }
          </style>
        </head>
        <body>
          <div class="invoice-container">
            <div class="header">
              <img class="logo" src="https://unifi1.via-app.ca/viamenu/HOME.png" alt="Restaurant Logo">
              <div class="header-text">
                <h1>Restaurant Invoice</h1>
                <div class="order-type">${orderTypeText}</div>
                <p>${branchName}</p>
              </div>
            </div>
            
            <div class="invoice-info">
              <div>
                <p><strong>Invoice #:</strong> ${orderId || 'N/A'}</p>
                ${this.oredrType === 2 ? `<p><strong>Table #:</strong> ${this.tableId || 'N/A'}</p>` : ''}
              </div>
              <div>
                <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
                <p><strong>Time:</strong> ${new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
              </div>
            </div>
            
            <table>
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Price (AED)</th>
                  <th>Qty</th>
                  <th>Total (AED)</th>
                </tr>
              </thead>
              <tbody>
                ${this.orderItems.map(item => `
                  <tr>
                    <td>
                      ${item.name}
                      ${item.note ? `<div class="note">Note: ${item.note}</div>` : ''}
                      ${item.customizations.length > 0 ? `
                        <div style="font-size: 0.9em; color: #666;">
                          ${item.customizations.map(c => `${c.name}: ${c.option}`).join(', ')}
                        </div>
                      ` : ''}
                    </td>
                    <td>${item.price.toFixed(2)}</td>
                    <td>${item.quantity}</td>
                    <td>${(item.price * item.quantity).toFixed(2)}</td>
                  </tr>
                `).join('')}
                <tr class="total-row">
                  <td colspan="3">Subtotal:</td>
                  <td>${this.netTotal.toFixed(2)}</td>
                </tr>
                ${this.orderItems.reduce((acc, item) => {
  const itemTaxes = item.taxes || [];
  return acc + itemTaxes.map(tax => `
    <tr>
      <td colspan="3">${tax.name} (${tax.percentage}%):</td>
      <td>${(item.basePrice * (tax.percentage/100) * item.quantity).toFixed(2)}</td>
    </tr>
  `).join('');
}, '')}
<tr class="total-row">
  <td colspan="3">Total Tax:</td>
  <td>${this.tax.toFixed(2)}</td>
</tr>
                ${this.firstvalue ? `
                <tr>
                  <td colspan="3">Discount (Fixed):</td>
                  <td>-${this.firstvalue}</td>
                </tr>
                ` : ''}
                ${this.secondvalue ? `
                <tr>
                  <td colspan="3">Discount (${this.secondvalue}%):</td>
                  <td>-${(this.netTotal * this.secondvalue/100).toFixed(2)}</td>
                </tr>
                ` : ''}
                <tr class="total-row">
                  <td colspan="3">Grand Total:</td>
                  <td>${this.grandTotal.toFixed(2)}</td>
                </tr>
              </tbody>
            </table>
            
            ${this.orderNote ? `
            <div style="margin-top: 20px;">
              <h4>Order Notes:</h4>
              <p>${this.orderNote}</p>
            </div>
            ` : ''}
            
            <div class="footer">
              <p>Printed: ${printedDate}</p>
              <p>Office# 311, SIT Tower, Silicon Oasis, Dubai-UAE, P.O.Box: 6847</p>
              <p>Phone: +971 4 320 7442 | Email: sales@unifi-me.com</p>
              <p>www.unifi-me.com</p>
            </div>
          </div>
        </body>
      </html>
    `;

    await axios.post(
  `${BASE_API_URL}/api/orders/reports/save-invoice`,
  {
    orderId: orderId,
    content: printContent 
  },
  {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  }
);
    // 6. Open print window
    const printWindow = window.open('', '_blank');
    printWindow.document.open();
    printWindow.document.write(printContent);
    printWindow.document.close();
    
    printWindow.onload = function() {
      setTimeout(() => {
        printWindow.print();
        // Optional: Close the window after printing
        // printWindow.close();
      }, 500);
    };
    this.$toast.success('Order printed successfully');

  } catch (error) {
    console.error('Printing error:', error);
    this.$toast.error(error.response?.data?.message || 'Failed to print order');
  }
},

  openNotesModal() {
     if (!this.$hasPermission('update order note')){
        this.$toast.error('Not Permitted');
        return;
    }
    if (!this.checkItemsBeforeAction()) return;
    this.showNotesModal = true;
    this.$nextTick(() => {
      $('#orderNotesModal').modal('show');
    });
  },
  

  clearOrderNote() {
    this.orderNote = '';
  },
  handlePaymentSuccess() {
    this.$toast.success('Payment processed successfully');
    this.closePayPopup();
    this.orderItems=[];
    this.oredrType = 0;
    this.tableId = 0;
  },
  handlePaymentError(error) {
    this.$toast.error(`Payment failed: ${error}`);
  },
  checkItemsBeforeAction() {
    console.log(this.orderItems.length === 0);
  if (this.orderItems.length === 0) {
    this.toastMessage = 'Please select at least one item before proceeding';
    this.showToast = true;
    setTimeout(() => this.showToast = false, 3000);
    return false;
  }
  return true;
},
  showCustomerModal() {
  if (!this.$hasPermission('create orders')){
        this.$toast.error('Not Permitted');
        return;
    }
if(this.showmodal != true){
  if (!this.checkItemsBeforeAction()) return;
}
  this.showModal = true;
  this.$nextTick(() => {
    if (this.$refs.customerModal) {
      this.$refs.customerModal.show();
      this.$refs.customerModal.resetForm();
    }
  });
},
closeModal() {
  this.showModal = false;
},
async handleCustomerSubmit(formData) {
  this.formData = formData;
  const isModalTrue = this.$route.params.showmodal === 'true';
if (!isModalTrue) {
 this.saveOrder();
}

},
formatPrice(price) {
    return price ? price.toFixed(2) : '0.00'
  },
   validateNumber(field) {
        // Remove non-numeric characters
        this[field] = this[field].replace(/[^0-9]/g, '');
        
        // If current field gets a value, clear the other field
        if (this[field].length > 0) {
            const otherField = field === 'firstvalue' ? 'secondvalue' : 'firstvalue';
            this[otherField] = '';
        }
    },
async saveOrder(){
  try {
    this.$root.isLoading = true; 
          this.loading = true;
    if (this.orderItems.length === 0) {
      this.toastMessage = 'Please add at least one item to create an order';
      this.showToast = true;
      setTimeout(() => this.showToast = false, 3000);
      return;
    }
    try {
          let token = localStorage.getItem('authToken');
    if(localStorage.getItem('waiterToken')){
         token = localStorage.getItem('waiterToken');
    } 
   const url = this.isEditing 
  ? `${this.$BASE_API_URL}/api/tables/${this.currentTableId}?appId=${localStorage.getItem('appId')}`
  : `${this.$BASE_API_URL}/api/tables?appId=${localStorage.getItem('appId')}`;
      
    const method = this.isEditing ? 'PUT' : 'POST';
    
    const response = await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({
        branchId: localStorage.getItem('branchId'),
        waiterId: localStorage.getItem('waiterId'),
        userId: localStorage.getItem('userId'),
        name: `${this.formData.tableNumber}`
      })
    });

    const data = await response.json();
    // this.$emit(this.isEditing ? 'table-updated' : 'table-added', data.data);
    this.tableId = data.data.id;
    console.log("tablename",data.data.table_name);
    this.table_name = Number(data.data.table_name);
  } catch (error) {
    this.$toast.error(`Failed to ${this.isEditing ? 'update' : 'create'} table, The table number must be unique`);
    return;
  }

    const orderPayload = {
  type: 2,
  tax: this.tax,
  totalPay: this.grandTotal,
  grand_total: this.grandTotal,
  note: this.orderNote,
  branchId: localStorage.getItem('branchId') || 1,
  net_total: this.netTotal
};

    const token = localStorage.getItem('authToken');
    
   const orderResponse = await axios.post(
  `${BASE_API_URL}/api/orders`, 
  orderPayload, 
  {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  }
);
 
    if (!orderResponse.data.status) {
      throw new Error(orderResponse.data.message || 'Failed to create order');
    }

    const orderId = orderResponse.data.data.id;
    
    // try {
    //   const tableResponse = await axios.get(
    //     `${BASE_API_URL}/api/tables/${formData.tableNumber}`,
    //     {
    //       headers: {
    //         'Content-Type': 'application/json',
    //         'Authorization': `Bearer ${token}`
    //       }
    //     }
    //   );

    //   // if (tableResponse.data.status && tableResponse.data.data.waiterId) {
    //   //   waiterId = tableResponse.data.data.user.id;
    //   // }
    //   this.waiterId = tableResponse.data.data.user.id;

    // } catch (tableError) {
    //   console.warn('Failed to fetch table details, using current user as waiter:', tableError);
    // }

    // Step 2: Assign order details (table, customers, etc.)

    const formattedDate = new Date().toISOString().replace('T', ' ').split('.')[0];
    const orderDetailsPayload = {
      type: 2,
      tableId: this.tableId,
      customersNumber: Number(this.formData.customerCount),
      reserved_at: this.formData.reserved_at || formattedDate,
      waiterId: Number(localStorage.getItem('waiterId')), 
      duration_hours: 1
    };

    await axios.put(
      `${BASE_API_URL}/api/orders/assign_order_details/${orderId}`, 
      orderDetailsPayload,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      }
    );

    // Step 3: Assign products to the order
    const productsPayload = {
      products: this.orderItems.map(item => ({
        productId: item.id,
        count: item.quantity,
        //quantity: item.quantity,
        price: item.price,
        note: item.note || '',
        customizations: item.customizations.map(custom => ({
          id: custom.id,
          option: custom.option
        }))
      }))
    };

    await axios.post(
      `${BASE_API_URL}/api/orders/assign_products/${orderId}`, 
      productsPayload,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      }
    );

    this.toastMessage = 'Order created successfully!';
    this.showToast = true;
    setTimeout(() => this.showToast = false, 3000);
    this.tableId = 0;    
    if(localStorage.getItem('waiterToken')){
      
       const isModalTrue = this.$route.params.showmodal === 'true';
if (isModalTrue) {
 this.$router.push('/loginwaiter');
 localStorage.removeItem('waiterToken');
 localStorage.removeItem('waiterId');
 localStorage.removeItem('isWaiterSuspended');
 localStorage.removeItem('WaiterBranchId');
}
    }

    this.orderItems = [];
    this.orderNote = '';
    
    this.closeModal();

  } catch (error) {
    console.error('Order creation failed:', error);
    this.toastMessage = error.response?.data?.message || 'Failed to create order';
    this.showToast = true;
    setTimeout(() => this.showToast = false, 3000);
  }
  finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
},
async takeawayOrder() {
  if (!this.$hasPermission('create orders')){
        this.$toast.error('Not Permitted');
        return;
    }
  try {
    this.$root.isLoading = true; 
    this.loading = true;
    if (this.orderItems.length === 0) {
      this.toastMessage = 'Please add at least one item to create an order';
      this.showToast = true;
      setTimeout(() => this.showToast = false, 3000);
      return;
    }

    // First create the basic order
    const orderPayload = {
      type: 3,
      uesrId: localStorage.getItem("userId"),
      totalPay: this.grandTotal,
      branchId: localStorage.getItem('branchId') || 1,
      note: this.orderNote,
      grand_total: this.grandTotal,
      net_total: this.netTotal
    };

    const token = localStorage.getItem('authToken');
    
    // Step 1: Create the base order
    const orderResponse = await axios.post(
      `${BASE_API_URL}/api/orders`, 
      orderPayload,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      }
    );

    if (!orderResponse.data.status) {
      throw new Error(orderResponse.data.message || 'Failed to create order');
    }

    const orderId = orderResponse.data.data.id;

    // Step 2: Assign products to the order
    const productsPayload = {
      products: this.orderItems.map(item => ({
        productId: item.id,
        count: item.quantity, 
        price: item.price,
        note: item.note || '',
        customizations: item.customizations.map(custom => ({
          id: custom.id,
          option: custom.option
        }))
      }))
    };

    await axios.post(
      `${BASE_API_URL}/api/orders/assign_products/${orderId}`, 
      productsPayload,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      }
    );

    // Handle successful order creation
    this.toastMessage = 'Order created successfully!';
    this.showToast = true;
    setTimeout(() => this.showToast = false, 3000);
    
    // Reset the order items
    this.orderItems = [];
    
    // Close the modal
    this.closeModal();

  } catch (error) {
    console.error('Order creation failed:', error);
    this.toastMessage = error.response?.data?.message || 'Failed to create order';
    this.showToast = true;
    setTimeout(() => this.showToast = false, 30000000000000);
  }
  finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
},
  openPopup() {
    if (!this.$hasPermission('create orders')){
        this.$toast.error('Not Permitted');
        return;
    }
    if (!this.checkItemsBeforeAction()) return;
      if(this.oredrType == 1){
        this.showdriversPopup = true;
      }else{
        this.showPopup = true;
      }
    },
    addNote(){
      if (!this.checkItemsBeforeAction()) return;

    },
    openPayPopup() {
    if (!this.orderId) return;
      if (!this.$hasPermission('pay order')){
        this.$toast.error('Not Permitted');
        return;
    }
        this.showpayPopup = true;
    },
    closePopup() {
      this.showPopup = false;
      this.showdriversPopup = false;

    },
    closePayPopup() {
    this.showpayPopup = false;
  },
    async handleAssignDriver(driverID) {
  try {
    this.$root.isLoading = true; 
    this.loading = true;
    const token = localStorage.getItem('authToken');
    const orderId = this.$route.params.orderId;

    if (!orderId) {
      throw new Error('Order ID not found');
    }

    const assignDriverPayload = {
      type: 1, 
      driverId: driverID,
      area: this.addressDetails.area,
      street: this.addressDetails.street,
      build: this.addressDetails.build,
      floor: this.addressDetails.floor,
      flat: this.addressDetails.flat
    };

    const response = await axios.put(
      `${BASE_API_URL}/api/orders/assign_order_details/${orderId}`,
      assignDriverPayload,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      }
    );

    if (!response.data.status) {
      throw new Error(response.data.message || 'Failed to assign driver');
    }

    this.toastMessage = 'Driver assigned successfully!';
    this.showToast = true;
    setTimeout(() => this.showToast = false, 3000);

  } catch (error) {
    console.error('Driver assignment failed:', error);
    this.toastMessage = error.response?.data?.message || 'Failed to assign driver';
    this.showToast = true;
    setTimeout(() => this.showToast = false, 3000);
  }
  finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
},

    async handleDeliverySubmit(deliveryData) {
  try {
    this.$root.isLoading = true; 
    this.loading = true;
    if (this.orderItems.length === 0) {
      this.toastMessage = 'Please add at least one item to create an order';
      this.showToast = true;
      setTimeout(() => this.showToast = false, 3000);
      return;
    }

    const orderPayload = {
      type: 1,
      area: deliveryData.area,
      street: deliveryData.street,
      build: deliveryData.build,
      floor: deliveryData.floor,
      flat: deliveryData.flat,
      note: this.orderNote,
      totalPay: this.grandTotal,
      grand_total: this.grandTotal,
      total: this.grandTotal,
      tax: this.tax,
      branchId: localStorage.getItem('branchId') || 1,
      net_total: this.netTotal
    };

    console.log('Order payload being sent:', orderPayload);
    const token = localStorage.getItem('authToken');

    const orderResponse = await axios.post(
      `${BASE_API_URL}/api/orders`, 
      orderPayload,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      }
    );

    if (!orderResponse.data.status) {
      throw new Error(orderResponse.data.message || 'Failed to create delivery order');
    }

    const orderId = orderResponse.data.data.id;

    const productsPayload = {
      products: this.orderItems.map(item => ({
        productId: item.id,
        count: item.quantity,
        grand_total: this.grandTotal,
        price: item.price,
        note: item.note || '',
        customizations: item.customizations.map(custom => ({
          id: custom.id,
          option: custom.option
        }))
      }))
    };

    await axios.post(
      `${BASE_API_URL}/api/orders/assign_products/${orderId}`, 
      productsPayload,
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      }
    );

    this.toastMessage = 'Delivery order created successfully!';
    this.showToast = true;
    setTimeout(() => this.showToast = false, 3000);

    this.orderItems = [];
    this.closePopup();

  } catch (error) {
    console.error('Delivery order creation failed:', error);
    this.toastMessage = error.response?.data?.message || 'Failed to create delivery order';
    this.showToast = true;
    setTimeout(() => this.showToast = false, 3000);
  }
  finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
},
  async handleLogout() {
      try {
        this.$root.isLoading = true; 
          this.loading = true;
        const token = localStorage.getItem('authToken');
                await axios.post(
          `${this.$BASE_API_URL}/api/auth/logout`, 
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
        this.$router.push('/login');
        
      } catch (error) {
        console.error("Logout failed:", error);
        
        // Force logout even if API fails
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
        this.$router.push('/login');
      }
      finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
    },
    async fetchProductsByCategory(categoryId) {
  const url = `${BASE_API_URL}/api/products?catId=${categoryId}`;
  const token = localStorage.getItem('authToken');
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    Authorization: `Bearer ${token}`,
  };

  try {
    this.$root.isLoading = true; 
          this.loading = true;
    const response = await fetch(url, { method: 'GET', headers });
    if (response.ok) {
      const data = await response.json();
      this.categoryProducts = data.data;
      this.selectedCategoryId = categoryId;
    } else {
      throw new Error('Failed to fetch category products');
    }
  } catch (error) {
    console.error('API Error:', error);
    this.error = error.message;
  }
  finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
},
  
  handleCategoryClick(category) {
    this.fetchProductsByCategory(category.id);
  },
  
  // Modify setActiveTab to reset selected category when switching tabs
  setActiveTab(tab) {
    this.activeTab = tab;
    if (tab !== 'categories') {
      this.selectedCategoryId = null;
    }
  },
  async fetchHotkeys() {
     if (!this.$hasPermission('view hotkeys')){
        this.$toast.error('Not Permitted to view hot keys');
        return;
    }
    const url = `${BASE_API_URL}/api/products/hotkeys`;
    const token = localStorage.getItem('authToken');
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Authorization: `Bearer ${token}`,
    };

    try {
      this.$root.isLoading = true; 
          this.loading = true;
      const response = await fetch(url, { method: 'GET', headers });
      if (response.ok) {
        const data = await response.json();
        this.hotkeys = data.data;
      } else {
        throw new Error('Failed to fetch hotkeys');
      }
    } catch (error) {
      console.error('API Error:', error);
      this.error = error.message;
    }
    finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
  },
  async fetchCategories() {
    const url = `${BASE_API_URL}/api/categories`;
    const token = localStorage.getItem('authToken');
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Authorization: `Bearer ${token}`,
    };

    try {
      this.$root.isLoading = true; 
          this.loading = true;
      const response = await fetch(url, { method: 'GET', headers });
      if (response.ok) {
        const data = await response.json();
        this.categories = data.data;
      } else {
        throw new Error('Failed to fetch categories');
      }
    } catch (error) {
      console.error('API Error:', error);
      this.error = error.message;
    }
    finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
  },

  toggleLinks() {
    const x = document.getElementById("links");
    if (x.style.display === "flex") {
      x.style.display = "none";
    } else {
      x.style.display = "flex";
    }
  },
  getCategoryName(category) {
    // Find English name (langId 1) or return first available name
    const englishName = category.languages?.find(l => l.langId === 1)?.name;
    return englishName || category.languages?.[0]?.name || 'Category';
  },
  // addToOrder(product) {
  //   // Check if item already exists in order
  //    const existingItem = this.orderItems.find(
  //     orderItem => orderItem.id === product.id
  //   );
    
  //   if (existingItem) {
  //     existingItem.quantity++;
  //   } else {
  //     this.orderItems.push({
  //       id: product.id,
  //       name: product.languages[0].name,
  //       price: parseFloat(product.price),
  //       quantity: 1,
  //       customizations: product.customizations,
  //       note: ''
  //     });
  //   }
  // },
totalTaxPercentage() {
  return this.orderItems.reduce((total, item) => {
    const itemTax = item.taxes?.reduce((sum, tax) => sum + tax.percentage, 0) || 0;
    return total + (itemTax * item.quantity);
  }, 0);
},
  addToOrder(product) {
  // Calculate total tax percentage
  const totalTaxPercentage = product.taxes?.reduce((sum, tax) => sum + tax.percentage, 0) || 0;
  
  // Check if item already exists in order
  const existingItem = this.orderItems.find(
    orderItem => orderItem.id === product.id
  );
  
  if (existingItem) {
    existingItem.quantity++;
  } else {
    // Create a deep copy of the product with fresh customization state
    const newItem = {
      id: product.id,
      name: product.languages[0].name,
      basePrice: parseFloat(product.price),
      price: parseFloat(product.price) * (1 + totalTaxPercentage / 100),
      quantity: 1,
      customizations: (product.customizations || []).map(c => ({
        ...c,
        isSelected: false // Start with customizations unselected
      })),
      note: '',
      taxes: product.taxes || []
    };
    
    // Apply any saved customizations from previous instances
    const savedItem = this.orderItems.find(i => i.id === product.id);
    if (savedItem) {
      newItem.customizations = savedItem.customizations;
      // Recalculate price based on saved customizations
      newItem.price = this.calculateItemPrice(newItem);
    }
    
    this.orderItems.push(newItem);
  }
},

// Add this helper method
calculateItemPrice(item) {
  let price = item.basePrice;
  
  // Add customization prices
  if (item.customizations) {
    item.customizations.forEach(custom => {
      if (custom.isSelected) {
        price += parseFloat(custom.price) || 0;
      }
    });
  }
  
  // Add taxes
  const totalTaxPercentage = item.taxes?.reduce((sum, tax) => sum + tax.percentage, 0) || 0;
  price = price * (1 + totalTaxPercentage / 100);
  
  return Number(price.toFixed(2));
},
  increaseQuantity(item) {
    item.quantity++;
  },

  decreaseQuantity(item) {
    if (item.quantity > 1) {
      item.quantity--;
    } else {
      // Remove item if quantity reaches 0
      this.removeItem(item);
    }
  },

  removeItem(item) {
    console.log(item);
    const index = this.orderItems.indexOf(item);
    if (index > -1) {
      this.orderItems.splice(index, 1);
    }
  },

customizeItem(item) {
  // Find the actual item in orderItems (not a copy)
  const actualItem = this.orderItems.find(i => i.id === item.id) || {...item};
  
  this.selectedItem = {
    ...actualItem,
    // Ensure basePrice is preserved
    basePrice: actualItem.basePrice || parseFloat(actualItem.price)
  };
  
  this.originalPrice = this.selectedItem.basePrice;
  this.availableCustomizations = (this.selectedItem.customizations || []).map(c => ({
    ...c,
    isSelected: c.isSelected || false
  }));
},
  clearCustomizations() {
  this.selectedItem.customizations.forEach(c => {
    c.isSelected = false;
  });
  this.selectedItem.price = this.calculateItemPrice({
    ...this.selectedItem,
    customizations: this.selectedItem.customizations.map(c => ({
      ...c,
      isSelected: false
    }))
  });
  this.selectedItem.note = '';
},

  saveCustomizations() {
  // Hide the modal
  const modal = document.getElementById('customizedish');
  $(modal).modal('hide');
  
  // Find the item in orderItems and update it
  const index = this.orderItems.findIndex(i => i.id === this.selectedItem.id);
  if (index !== -1) {
    this.orderItems[index] = {
      ...this.orderItems[index],
      note: this.selectedItem.note,
      customizations: [...this.selectedItem.customizations],
      price: this.selectedItem.price
    };
  }
  
  // Reset for next use
  this.selectedItem = {
    id: null,
    name: '',
    price: 0,
    quantity: 1,
    customizations: [],
    note: ''
  };
  this.availableCustomizations = [];
},
handleSearch() {
    // If we're searching, make sure we're showing the appropriate tab
    if (this.searchQuery && this.activeTab !== 'hotkeys' && !this.selectedCategoryId) {
      // If searching in categories view but no category selected,
      // we're already showing categories which is fine
    }
  },
  clearSearch() {
    this.searchQuery = '';
  },
},
computed: {
  selectedCustomizationIds: {
    get() {
      return this.selectedCustomizations.map(c => c.id);
    },
    set(ids) {
      this.selectedCustomizations = this.availableCustomizations
        .filter(c => ids.includes(c.id));
    }
  },
  filteredHotkeys() {
    if (!this.searchQuery) return this.hotkeys;
    const query = this.searchQuery.toLowerCase();
    return this.hotkeys.filter(item => 
      item.languages[0].name.toLowerCase().includes(query)
    );
  },
  filteredCategories() {
    if (!this.searchQuery) return this.categories;
    const query = this.searchQuery.toLowerCase();
    return this.categories.filter(category => 
      this.getCategoryName(category).toLowerCase().includes(query)
    );
  },
  filteredCategoryProducts() {
    if (!this.searchQuery) return this.categoryProducts;
    const query = this.searchQuery.toLowerCase();
    return this.categoryProducts.filter(product => 
      product.languages[0].name.toLowerCase().includes(query)
    );
  },
    netTotal() {
      if(this.ordernet > 0){
        return parseFloat(this.ordernet);
      }
      else{
  return this.orderItems.reduce((total, item) => {
    // Sum up the base prices (without tax)
    return total + (item.basePrice * item.quantity);
  }, 0);
      }

},
    tax() {
      if(this.ordernet > 0){
        return this.grandTotal - this.ordernet;
      }
  return this.orderItems.reduce((total, item) => {
    const itemTaxPercentage = item.taxes?.reduce((sum, tax) => sum + tax.percentage, 0) || 0;
    const itemTaxAmount = item.basePrice * (itemTaxPercentage / 100) * item.quantity;
    return total + itemTaxAmount;
  }, 0);
},
 grandTotal() {
  // Return selectedOrderTotal if it exists and is valid
  if (this.selectedOrderTotal && parseFloat(this.selectedOrderTotal) > 0) {
    return parseFloat(this.selectedOrderTotal);
  }
  
  // Apply fixed discount (firstvalue)
  const afterFixedDiscount = this.netTotal - this.firstvalue;
  
  // Apply percentage discount (secondvalue)
  const afterPercentageDiscount = afterFixedDiscount * (1 - (this.secondvalue / 100));
  
  // Add tax to the discounted subtotal
  const finalTotal = afterPercentageDiscount + this.tax;
  
  return finalTotal;
},
  },
  created() {
  window.addEventListener('keydown', this.handleGlobalKeyDown);
},
beforeUnmount() {  
  window.removeEventListener('keydown', this.handleGlobalKeyDown);
},
  async mounted() {
     this.$nextTick(() => {
    this.$refs.barcodeInput.focus();
  });
  if(this.$route.params.showmodal){
    this.showmodal = true;
    this.showCustomerModal();
  }
  this.orderId = this.$route.params.orderId;
  this.tableId = this.$route.params.tableId;  
  console.log(this.orderId);
  
  const token = localStorage.getItem('authToken');
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    Authorization: `Bearer ${token}`,
  };

  try {
  await Promise.all([this.fetchHotkeys(), this.fetchCategories()]);
  
  if (this.orderId) {
    const orderResponse = await fetch(
      `${BASE_API_URL}/api/orders/${this.orderId}`,
      {
        method: 'GET',
        headers: headers,
      }
    );

    if (orderResponse.ok) {
      const orderData = await orderResponse.json();
      const order = orderData.data;
      console.log(order.table_name);
      this.table_name = Number(order.table_name)
      this.oredrType = order.type
      this.selectedOrderTotal = order.grand_total
      this.ordernet = order.net_total
      
      this.orderItems = order.products.map(product => ({
        id: product.id,
        name: product.name || `Product ${product.id}`,
        price: parseFloat(product.pivot.price),
        quantity: product.pivot.count,
        customizations: [], 
        note: product.pivot.note || ''
      }));
      
      this.addressDetails = {
        area: order.area,
        street: order.street,
        build: order.build,
        floor: order.floor,
        flat: order.flat
      };
      console.log('Order data loaded:', order);
    } else {
      throw new Error('Failed to fetch order details');
    }
  }
} catch (error) {
    console.error('API Error:', error);
    this.error = error.message || 'An error occurred while fetching data.';
  } finally {
    this.loading = false; 
  }
},
};
</script>




<style>
body {
  font-size: 14px;
}

@media (max-width: 600px) {
  .main_box {
    flex-direction: column; 
  }

  .left_panel, .right_panel {
    width: 100% !important; /* Full width */
    padding: 10px !important;
  }

  .content_table {
    overflow-x: auto; /* Allow horizontal scrolling for tables */
  }

  .table_header, .table_row {
    flex-wrap: wrap; /* Allow items to wrap */
  }

  .itemcell, .ratecell, .qtycell, .totalcell {
    flex: 1 1 100px; /* Flexible columns */
    min-width: 80px; /* Minimum column width */
    font-size: 12px !important; /* Smaller font */
  }

  .right_panel .right {
    width: 80px !important; /* Smaller buttons */
    height: 80px !important;
    margin: 5px !important;
  }

  .right_panel .txt {
    font-size: 10px !important; /* Smaller button text */
  }

  /* Modal adjustments */
  .modal-content {
    width: 95% !important;
    margin: 10px auto !important;
  }
}

/* Adjust for height constraints (800px or less) */
@media (max-height: 800px) {
  .main_box {
    height: auto !important;
    min-height: 100vh;
  }

  /* .content_table {
    max-height: 400px; 
    overflow-y: auto; 
  } */

  .right_panel {
    justify-content: flex-start !important;
    /* overflow-y: auto; */
  }
}
  .green {
    background-color: #4CAF50; 
  }
  .red {
    background-color: #F44336; 
  }
  .search-bar-container {
  position: relative;
  padding-right: 10px;
}

.search-input {
  width: 100%;
  padding: 8px 15px;
  border: 1px solid;
  border-radius: 20px;
  font-size: 14px;
  outline: none;
}
.barcode-search-container {
     height: fit-content;
     padding-left: 22px;
     width: 55%;
}

.barcode-input {
  flex: 1;
    padding: 8px 15px;
    border: 1px solid;
    border-radius: 20px;
    font-size: 14px;
    outline: none;
    width: -webkit-fill-available;
}

.clear-barcode-btn {
  background: none;
  border: none;
  font-size: 20px;
  margin-left: 8px;
  cursor: pointer;
  color: #777;
}

.barcode-results {
  position: absolute;
  z-index: 1000;
  background: var(--bg-color);
  width: calc(70% - 20px);
  max-height: 200px;
  overflow-y: auto;
  border: 1px solid;
  border-radius: 4px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.barcode-result-item {
  padding: 10px;
  border-bottom: 1px solid #eee;
  cursor: pointer;
}

.barcode-result-item:hover {
  background-color: #2b2b2b;
}
.clear-search-btn {
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  font-size: 18px;
  cursor: pointer;
  color: #999;
}
.right10{
background-color: rgb(255 18 0 / 50%);
}
.clear-search-btn:hover {
  color: #333;
}
.white{
  color: #fff;
}
.aa.active, .ab.active {
  color: white;
}
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-dialog {
  background: white;
  border-radius: 8px;
  width: 90%;
  max-width: 500px;
}

.modal-content {
  padding: 20px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.modal-header h5 {
  margin: 0;
  font-size: 1.25rem;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
}

.reason-input {
  width: 100%;
  min-height: 100px;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  resize: vertical;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 15px;
}

.btn {
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}

.btn-secondary {
  background: #6c757d;
  color: white;
}

.btn-danger {
  background: #dc3545;
  color: white;
}
</style>