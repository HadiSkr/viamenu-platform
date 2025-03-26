<template>
     <body class="class-1">
        <div class="pos" id="pos">
            <!-- header -->
            <div class="header_row">
                <div class="logo_container d-flex flex-row justify-content-between">
                    <img class="logo"  src="../assets/logo.png" alt="logo">
                    <div class="humbbar  flex-column justify-content-center " id="humbbar">
                        <a href="javascript:void(0);" class="icon m-auto" onclick="myFunction()">
                            <svg xmlns="http://www.w3.org/2000/svg" height="36px" width="36px" viewBox="0 0 448 512"><!--! Font Awesome Free 6.1.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2022 Fonticons, Inc. --><path d="M0 96C0 78.33 14.33 64 32 64H416C433.7 64 448 78.33 448 96C448 113.7 433.7 128 416 128H32C14.33 128 0 113.7 0 96zM0 256C0 238.3 14.33 224 32 224H416C433.7 224 448 238.3 448 256C448 273.7 433.7 288 416 288H32C14.33 288 0 273.7 0 256zM416 448H32C14.33 448 0 433.7 0 416C0 398.3 14.33 384 32 384H416C433.7 384 448 398.3 448 416C448 433.7 433.7 448 416 448z"/></svg>
                          </a>
                    </div>
                </div>
                <div class="links  flex-row" id="links">
                    <div class="centered pos active"><span class="element ">POS</span></div>
                    <div class="centered dinein"><span class="element">Dine-In</span></div>
                    <div class="centered takeaway"><span class="element">Takeaway</span></div>
                    <div class="centered delivery"><span class="element">Delivery</span></div>
                    <div class="centered bills"><span class="element">Bills</span></div>
                </div>
                <div class="righttext text-right  d-flex flex-row">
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
                    <div class="menue">
  <div class="menue_icons">
    <div class="first_row">
      <div class="aa" :class="{ active: activeTab === 'hotkeys' }" @click="setActiveTab('hotkeys')">
        <span>HOT KEYS</span>
      </div>
      <div class="ab" :class="{ active: activeTab === 'categories' }" @click="setActiveTab('categories')">
        <span>MAIN MENU</span>
      </div>
    </div>
    <!-- ... keep your second_row as is ... -->
  </div>
  
  <div class="line"></div>
  
  <div class="third_row d-flex flex-row flex-wrap">
    <!-- Hot Keys Content -->
    <template v-if="activeTab === 'hotkeys'">
      <div v-for="(item) in hotkeys" :key="item.id" class="item" @click="addToOrder(item)"
      :style="item.image ? {background: `url(${item.image})`, backgroundSize: 'cover'} : {backgroundColor: '#E3655B'}">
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
    <div v-for="category in categories" :key="category.id" class="item" 
         @click="handleCategoryClick(category)"
         :style="category.image ? {background: `url(${category.image})`, backgroundSize: 'cover'} : {backgroundColor: '#E3655B'}">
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
    <div v-for="product in categoryProducts" :key="product.id" class="item" 
         @click="addToOrder(product)"
         :style="product.image ? {background: `url(${product.image})`, backgroundSize: 'cover'} : {backgroundColor: '#E3655B'}">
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
                    <div class="content_table">
                        <div class="center-panel d-flex flex-column justify-content-between ">
                            <div class="">
                                <div class="table_header d-flex flex-row ">
                                    <div class="itemcell cell" style="font-size: 16px;font-weight: 700;">ITEM</div>
                                    <div class="ratecell cell" style="font-size: 16px;font-weight: 700;">RATE</div>
                                    <div class="qtycell cell" style="font-size: 16px;font-weight: 700;">QNT</div>
                                    <div class="totalcell cell" style="font-size: 16px;font-weight: 700;">TOTAL</div>
                                </div>
                                <!-- loop backend data to get table content rows-->
                                <div v-for="(item, index) in orderItems" :key="index" class="table_row d-flex flex-row">
        <div class="itemcell cell">
          {{ item.name }}
          <div v-if="item.note" class="note-text" style="color: red; font-size: 12px;">
      {{ item.note }}
    </div>
          <div v-if="item.customizations.length > 0" class="afteredit">
            <span v-for="(custom, cIndex) in item.customizations" :key="cIndex">
              {{ custom.name }} ({{ custom.option }})
              <span v-if="cIndex < item.customizations.length - 1"> - </span>
            </span>
          </div>
        </div>
        <div class="ratecell cell">{{ item.price }}</div>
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
          <span class="customize" id="customize1" @click="customizeItem(item)" data-toggle="modal" data-target="#customizedish">
            <svg style="background-color:#E3655B;padding:2.5px;border-radius: 5px;" version="1.1" id="Layer_1" width="23.05px" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
                                                viewBox="0 0 512 512" xml:space="preserve">
                                                <image style="overflow:visible;"  width="512" height="512" xlink:href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJ
                                                bWFnZVJlYWR5ccllPAAAAyFpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdp
                                                bj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6
                                                eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNS1jMDE0IDc5LjE1
                                                MTQ4MSwgMjAxMy8wMy8xMy0xMjowOToxNSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJo
                                                dHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlw
                                                dGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAv
                                                IiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RS
                                                ZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpD
                                                cmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIChXaW5kb3dzKSIgeG1wTU06SW5zdGFuY2VJ
                                                RD0ieG1wLmlpZDpGMjIyNzJCRTA4Q0MxMUVEOEMxNEMyMUUyQzg2MTRDNyIgeG1wTU06RG9jdW1l
                                                bnRJRD0ieG1wLmRpZDpGMjIyNzJCRjA4Q0MxMUVEOEMxNEMyMUUyQzg2MTRDNyI+IDx4bXBNTTpE
                                                ZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOkYyMjI3MkJDMDhDQzExRUQ4QzE0
                                                QzIxRTJDODYxNEM3IiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOkYyMjI3MkJEMDhDQzExRUQ4
                                                QzE0QzIxRTJDODYxNEM3Ii8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBt
                                                ZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+DQn4JwAAE15JREFUeNrs3dFyI6cWBdBBpf//ZVJJ3ZvK
                                                VGZiSW7oc9hrPSe2RAN7g+XxmHP+ANqzkDnRMATrPA0BCHpoNt8VAwUAhD1YGwqBAgACH6wdhUAB
                                                AKEP1pVCoACA0AdrThlQAEDoQ/BajC8CCgAIfnAroAAAgh/cCigAgOAHRUABAIQ+KAJneHjOIPyB
                                                367vY9e4GwAQ/EDgjYACAIIfCCwCfgQAry984Q8ccxBQAMCpHwg8FCgA4NQPBB4QFABw6gcCDws+
                                                BAhnBb8/dIJ1eO/rbrMGFQDouekIek42Gq/PNr8poABAj81F4KMU9Fqz5W8DFAAEv9AHhSCwBCgA
                                                CH+hD6cVgkpru+yPBBQAhL/Qh1PLQLUiUGqtKwAIf8EPbgUCS4ACgOAX/OBWILAEKAAIf6EPikBg
                                                CfAvASL81282wh9qFoE71+btN5IKAMLfqR8UgcASoAAg/J36gfvW7W0lQAFA+At+4Od1HFECFACE
                                                f99NAzinzG/ftxQAhL9TP1Cj2G/dvxQAhL9TP1Cn5G/bx/w7ACD439180orPNB7G43/va24c4+Xj
                                                6AYAp3/h/+4YzqA5NS/871LmyMnjcdRNgAKA8Bf+n4zh6aE3C8/DymUoYTx2/khg6RgqAAh/4T9N
                                                I+NhLMvuCcvGUAHA5iL8bfACzxwJ3BsUAGy0/724hb95hXG9uwQsGT8FAPJO/YLO2N7xXpSAYuOn
                                                AGCDFf42dpSjwBKgAGADEf5gDgbuHwoACH8wF/vsI5eNnQKATUP4GzuUgMASoABgsxD+0P40Gzh2
                                                CgDCX/gLfwgsAd9e2woAoEChpAaWAAUAp39jB0pe4BgqAFiQGEM8675j+HHRVwBIPMHazIwhnnn8
                                                XqkAIPwxhrQ9xRq/zykAgPDn7jkwjN/+EqUA4PSP8cNcCBw/BQALzns2fuaa9xl4eFIASDn9Y6P3
                                                XmuO1zB2bgDApl7vvQtE4+U99xq7lw9RCgCnn/5tTsZu1/tWNI1ZKwoA2JxtzN9//4LMmLW7BXga
                                                e5z+l76HKpvceHGcbcrGbPWYVRuvWeB1jh83fP5pzOkzVxxZAEax1y0koOeeU20vuWwf9CMATj39
                                                V3vd84ffcICua3fXLcBWCgAn2rGQ5ub/D7hv7XYt8FMBgBrhD/Reu6vX/tZbAAWA08J0NHi9CgTY
                                                s26nAIDgBuu3zl4wdr1vBQCnf+EPBO4JCgAIf6DW3rDlswD+ISBOMZotcBtngQ0wbFyN6boxHx1f
                                                oxsAnKqFf8VxNfbvj+m84L+hzl6xvFQoACCAKoWUwFo/V42peaIAcIxtn5rFmB4yronPY5jjCgDC
                                                4PSN6LTnrTxYh6ljunSvUAAQpjZFIZM7tmnPxwchFQCwATULf0VCSeuyBivfAkwFAIS/UMHzcgMA
                                                bTeaToEq/PHcrEcFAJz8hQieX4F1ORq9VgUAhL/wwHPk+89XAUCwCn9IvwmIXPcKADYV4d/h2SpT
                                                1uvq+RU3xxQAuD5ohD9KpmdS/msrAHDtQrMpCzrlzlxr8VwVACzS676HoLIhG58zxjRi/SsAcM2C
                                                thELN+OUOa5tPz/w9IzZZDbfBKaNV6gVHy+fxTh//V/6nBUAEEjGWgkgcE76EQBgozV+BFIAsMHh
                                                2RpHzyTPVAAA4W88cQMAsD1shJXnwg3PRQEA7tyUhIybANwAAGFhI5zqPhfPRgGAS/jVpKywGS/+
                                                d3gu3Mi/AwBUOHXiueAGAGxeAAoAAKAAAAAKAACgAAAACgAAoAAAAAoAACgAAIACAAAoAFCCvykA
                                                oAAAAAoAAKAAUIo/4gNwjct+FKoAEDv5AdwAAABRByAFALcAAHmGAsC2yaYEANTZ8xQALAiAwL1O
                                                AcDCAMja44YCwG6j0QIBOPqAowBgoQDU28+W72kKAKfcAmxbNACN97C/9+Cn8ebw2wD/CiHQZb/a
                                                SgHgrluAefriAii49/7NjwAAICz8FQBKTUYA9lEAUAIAAvdaBYA7+fk8wE17rQKA8AcI3HMVAIQ/
                                                QODeqwAg/AECKQAAEHgIUwBw+gcI3IsVAAAIpADg9A+gAAAACYcyBQAA3ADAmqZpCAAUAABAAQAA
                                                FAAAYLmnIaARfz4Y4KLPVbkBAIBACgAAKAAAgAIAACgAAIACAAAoAACAAgAAKAAAgAIAACgAAIAC
                                                AAAoAACAAgAAKAAAgAIAACgAAIACAAAoAACgAAAACgAAoAAAAAoAAKAAAACNPA0BjcwCr2EYw6MM
                                                zwsFAHh3Qx5NXzc/j8vwrFAAgE82aqdIz9Ezoh2fAYBrNu9Z+LWhoIECwC1GyPu0kXt+pxRHFACg
                                                cQkQLuYJKABgc6fIszM/qGAoAGybbIIEzAvcAIDNHvMBbjyQKQC4BbDpYx7gBgCw+eP5k3AQUwBw
                                                CyAEWDc/PXfKzm8FACXg3BIwTDXgdxQAlABw+uf8uT0UAJQAtwCc95zh7T1AAUAJUAK4doyEPy0o
                                                ADgpKQHpwS/8idxr/DlghP+9739nMA9jrxCBAoBNP7ukCMB+hdYzM18uPWyMOd1YcfTkHw1eq43d
                                                fDZHzJ/t+6HPAHDyaX+sWDTNTwIIf87er16mAHDahrlqISkBCH9+NH/eUwHA4lECEP6E3wYoAJyy
                                                aY6Ni1MJoPs8I3cOTAUAC8XmjKJG8N6mANB90xwHLkzhkh3+CiZb5oMCgIXhhInwJ3AeKwBQd7NW
                                                AoQ/LJsbCgBdN89x8sJUAmzwsHqOKABYCDZv7i1i5g+3UACg/ibuFuDc8Ie79pmpAIAQ4r5xd/rH
                                                DQAcsGH6PIDwF/4oABAaXEoAwp8Wc0cBAJs7e4uW+YEbADh44/ShQOEPCgAgpIyr0z8KAKTweQDh
                                                L/xRAEAJUALMA1AAwOZPyunf80cBACXALUBY+IMCAAixwHFz+qesp00Nm7XxQfijANi0AEABEPoA
                                                F+xzbgMol5/Pji8aQBmA+gVA8AP8e09UBDi2AAh+AEWAorn6rP4CARQBuNx4LJrIALy/f9pD2Zav
                                                DxMX4OyNHnNiVQEwWQGUAPoYVxQAkxRgXQmwx7JsDjwqvigA7LWsffaPD1+QCQmgBNDvmY9PC4BJ
                                                CKAEsPY5b3nW/hwwgBJAxvMdnxYAEw9ACaDxqf+fniYcABxf5MYnBUD4A7gFoK/xyQ3ArPrCAYQw
                                                fO5Z7PUIe6DzqUopoMXp/6sCMCu8QICmm60yQOlD9fPm8Bf8wOmbryJASY8bF4bwB+JPYXDXvHvc
                                                cPq3GIDEzdjeR6nS+bAAANwGkDfHHptO/yY9gP2QQnPrYbIDKAEc4a1D/GPD6R8AJYBiJeBhggMo
                                                AeSVgIeJDQB5JeDxTlsQ/gAOS5xRAh7GB0AJIK8EPExkAMgrAW4AANwCEOjx49qf/5vA17U1v5YJ
                                                wLJbgKcxqfMwPvhvFC7A/nBuBiylAPR+2NNih+NC2+1fZkHb8dznP7/vc+GbYW/LUwaA3272tCoE
                                                W3LDhwDXLr4Z+L0BqHugngpARvgqAmDzxzxwA7ApcL0uAK4qASuKwF+Z4EOAOQE7nS4AcAOQe7p2
                                                GwDQ7yZAARCmSgCAEqAACFElAIAPMkAByA5PJQAg9BZAARCaSgBAIAVAWCoBAIG3AAqAkATADQAK
                                                DgAKAGnhqAQAKAAAgALg9O/9AnAMfwugRhiOgq8JADcALAz+seH/cQsAgBuAIsF/1dcQ1gC4AWhw
                                                Ch7Fv55bAAAFgCZhPQwtAApAzdPv6pBWAgBQAEJO/qu/jx8DABzqhA8BVg+pYXxBcQc3ANcGk3Cy
                                                aYE9BoIKQJdFKYxBEQAFICz8FQ84rwjAMfPwYQECgBsAnMIBhxACMuph4SkgALgBAAAUAACgiEtv
                                                whUAAHADAAAoAABABVde/49uBcCn2gHADUBUW+v4/eFEDiIoABYfAPQ90HW8AVACAHsPfHMePyzE
                                                fq2t8PcF4Q9NPA9YkMJO+IPgx54eVABWLtB58dcaxheASvu53wI461Q+V04WAM7JDgVgX/DNzhMF
                                                gLMoAGe0OeEPIC/eOtgqAP0f6qrwd/0P4AYg0soAnBcE9xVfA4DzD4q/9DTOJR7yKDYxnP4BDj/Q
                                                KgBfD9qOwJ3/8bCc8gGc/t0AmABO/wB8f0/3GQCBCEDg4U8BUAKUHYDAPV0BQPgDhJ3+FQABCcCZ
                                                4f9lZikASoByAxB08lcAhKXwBwjOKQUgOzSFP0Dg6V8ByA5P4Q9wXvi/vLcrAJkhKvwBQk/+CkBu
                                                mAp/gDPD/639XQHICdUh/AFQALICVvADOP3/xB8DWvcQZqHXAoDwVwACioDgB8gI/48pAGcVAcEP
                                                kBX+H+/7CsA9p/JZ4eEDkBn+CkCNMvDqZBH0AIL/skxQAHoUAwCE/6X8GiAA9Ar/Sw6LCgAAhIX/
                                                n/wIAADqB/+l4e8GAAACw98NAADUDv5lFAAAqB38S35DzI8AACAs/N0AAEDN4F8a/goAANQL/uXh
                                                rwAAQJ3Q3xb+CgAA1PpU/7Z/El4BAEDoBwW/AgCA0A8NfwUAAGEfGP4KAABCPjD8FQCwSZbdnBCQ
                                                h7t9fSkAYNN/9esoBHBA8CsAIPS/8z2UAWgc/goACP7vfl9FAJoFvwIAgl8RgNDw/5O/BgjC/9TX
                                                BHcHf+li7AYABL/bAAg48bsBAOHvtUJ4+CsAIFC9Zrgm+NvdfCkAIEi9dggKfgUABKj3AIHB/38+
                                                BAiCc8d78cFATgj9o7gBAOHvPcHhp303ACAo3QRA4GlfAQCA0MBXAMDp3y0AmIcKAAh/JQBhrwAA
                                                gIBXAIDjTv+jyGtxCyAYUQCAQiEwbiomwGb+HQA49/T/3d9fXv37zwoGKADAjaf+nV8LUADA6b9B
                                                +K8uAW4BQAEAip/W3QSAAgCEhb8SAIc56bcAXCUi/Pd9r3n42lV0UACEPhBoKgOc7tF4cQp/uC+g
                                                kkLRXoMCYDECbgRAAbAIIfP0n3gLYP9BAQBwEwAKAACgAGjeAKAAACv59TRAAQCUEEABAPbwozlQ
                                                AADhCygA13PVCABuAAAcRCClAFh8AOAGAOLN0O/tAAKBBcAiBOw7EHoDMCxIuPUknnL6t9dwrKdW
                                                DlHBbR0DrW8AgPvKhOICCgAQVgKEPygAwDetuPpeGdCzyRgACgC4CXDyB37laQjg6BIwLvo6gBsA
                                                4EKrr8DnhyH+6f9X6b0DbgDAjcCLwevEDwoAsPEWIO3X+Jz+4WZ+BAAACgDgROy9ggIACEbvERQA
                                                AEABAJyQvTdQAABBKfxBAQAEpvAHBQCIDE7hDwoAEBagwh8UACAsSIU/FOefAoZegTqbvE7ADQAQ
                                                ErDCH9wAAEG3AYIfFAAgqAgIflAAgKAiIPhBAQAKFoEVZUDogwIANCsDnxQCgQ8KAHBgIQDC+TVA
                                                AFAAAAAFAABQAAAABQAAUAAAAAUAAFAAAAAFAABQAAAABQAAUAAAAAUAAFAAAAAFAAD40tMQcLH5
                                                xn/rb9QDKAAEBP4r/69SAKAAcGDov/q1FQEABYDDQ/+r76cMAFzMhwCpGP6/+v7TYwBQAMgMXiUA
                                                4CJ+BEC3oPUZAQA3AASfst0GACgAhIaqEgCgABAapkoAgAJAaIgqAQAKAKHhqQQAKACEhqYSAKAA
                                                EBqWSgCAAkBoSCoBAAoAAKAAML1PABQA4e/9AgTytwBYaQhlAAWA80/D44P/Zm543/5wEIACwE3B
                                                /9X/62YAYCOfAeDO8F/xdX53CwCAAhBnVQCO4l8PAAWAJmE9FAEABYCs8F/JjwEAFIAoVwffrvB3
                                                CwCwUPffAnCqO/vkPy5+xuYLiigccANgMwd27DP2GhQAC9JJyAmM4CIACgCAEgAKgAWIWwAABQAB
                                                DG4BQAGw8ABAAQAAFAAAQAEAABQAACC+APgkOgC4AWAjv4EBoACAAkIsN5EoABYfIPxBAbAIncJB
                                                +IMCYDGieCD8obLnIYtSSOwL47H5+4HgBwXAQhWi5gnAFfwWgNCrWihm8XEAUACIM5t/fQAFwBBQ
                                                LKSFP4ACwEVWXX/PiwN7Nnv/AAoAbgMKFQkAvvA0BFG3ACtDdr554p4b3zcACgANbgQAWMyPAPJu
                                                AbxfABQAAFAAcCr2PgEUAISj9wegACAkAVAAQLEBUAAQlt4PgAKA0PQ+ABQAhKfXD6AAIESFP8Cd
                                                /FPA/CpMZ6PXCoAbAELCVfgDuAEg6DZA8JPAH9PCDQBlQncUeR0AuAEg5EZA8AMULwDTZq0ICH0o
                                                t1bBDQBLN5d54deCVH7+jwKA0wYA6zwu3ri1VwBoUgAAuJ8DFO0LgEkMcC8/kuO2GwAlAMCeSYMC
                                                oC0CCH/cAJjUAE050PF2AVgxaZQAAHskYTcAJjiAvZHgAmCiA+zZE13/83EBGA0nPIDwh6I3ACY+
                                                IPj9ES2KF4CxYREAOPVDwRuAHSXAggCc+p3+ucmzwOIweQEnfuFPoQIwNk7iaTIDQh9ybgAsIgCn
                                                f27wMLkAhD8KgEkGIPxRAEw2AEguAEoAgNM/oQXAxAMQ/oQWABMQQPgTWgBMRADhT2gBMCEBhD+h
                                                BcDEBFgb/PZYyhYAJQDAqZ/QAqCpAgh/mnkumrj+PX8AwU/ADYCJDPD5fmnPpP0NgNsAAAclwgvA
                                                rya5MgAIfggpAG4FAKEP4QXgd4tBIQAEPmz0hwADAJd7ShE569PuAAAAAElFTkSuQmCC" transform="matrix(1 0 0 1 0.0698 0.3256)">
                                                </image>
                                            </svg>
          </span>
        </div>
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
                            <div> TAX (5%):</div>
                            <div>{{ tax.toFixed(2) }}<span class="currency"> AED</span></div>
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
                                                <input type="text" id="first">
                                                <label for="first">#</label>
                                            </div>
                                            <div class="d-flex">
                                                <input type="text" id="second">
                                                <label for="second">%</label>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="notefooter d-flex flex-row">
                                        <span><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 6.1.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2022 Fonticons, Inc. --><path d="M368.4 18.34C390.3-3.526 425.7-3.526 447.6 18.34L493.7 64.4C515.5 86.27 515.5 121.7 493.7 143.6L437.9 199.3L312.7 74.06L368.4 18.34zM417.4 224L371.4 377.3C365.4 397.2 350.2 413 330.5 419.6L66.17 508.2C54.83 512 42.32 509.2 33.74 500.9L187.3 347.3C193.6 350.3 200.6 352 207.1 352C234.5 352 255.1 330.5 255.1 304C255.1 277.5 234.5 256 207.1 256C181.5 256 159.1 277.5 159.1 304C159.1 311.4 161.7 318.4 164.7 324.7L11.11 478.3C2.809 469.7-.04 457.2 3.765 445.8L92.39 181.5C98.1 161.8 114.8 146.6 134.7 140.6L287.1 94.6L417.4 224z"/></svg></span>
                                        <span>Note</span>
                                    </div>
                                </div>
                                <div style="position: relative;">
                                    <div class="leftborder"></div>
                                </div>
                                
                                <div class="d-flex flex-column p-2 justify-content-center">
    <div> Ground TOTAL: </div>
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
        <h5 class="modal-title">CUSTOMIZE: {{ orderItems?.name }}</h5>
      </div>
      <div class="modal-body1 d-flex flex-column justify-content-between">
        <!-- Add this textarea section -->
        <div class="notes-section mb-3">
          <label for="item-notes" class="form-label">Special Instructions:</label>
          <textarea 
            id="item-notes" 
            class="form-control" 
            rows="3" 
            v-model="orderItems.note"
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
                        
                        <!-- <div class="line2">
                        </div>
                        <div class="line3"></div>
                        <div class="line1"></div> -->
                    </div>
                </div>
                
                <div class="right_panel">
                    <div class="right right1 d-flex flex-column justify-content-center align-items-center">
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
                    <div class="right right2 d-flex flex-column justify-content-center align-items-center">
                        <img class=""  src="../assets/Takeaway 1.png" alt="Takeaway">
                            
                        <div class="txt">Takeaway</div>
                    </div>
                    <div class="right right3 d-flex flex-column justify-content-center align-items-center">
                        <img class=""  src="../assets/Delivery 1.png" alt="Delivery">
                        <div class="txt">Delivery</div>
                    </div>
                    <div class="right right7 d-flex flex-column justify-content-center align-items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="dollarsign" width="27" height="48" viewBox="0 0 320 512"><!--! Font Awesome Free 6.1.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2022 Fonticons, Inc. --><path d="M160 0C177.7 0 192 14.33 192 32V67.68C193.6 67.89 195.1 68.12 196.7 68.35C207.3 69.93 238.9 75.02 251.9 78.31C268.1 82.65 279.4 100.1 275 117.2C270.7 134.3 253.3 144.7 236.1 140.4C226.8 137.1 198.5 133.3 187.3 131.7C155.2 126.9 127.7 129.3 108.8 136.5C90.52 143.5 82.93 153.4 80.92 164.5C78.98 175.2 80.45 181.3 82.21 185.1C84.1 189.1 87.79 193.6 95.14 198.5C111.4 209.2 136.2 216.4 168.4 225.1L171.2 225.9C199.6 233.6 234.4 243.1 260.2 260.2C274.3 269.6 287.6 282.3 295.8 299.9C304.1 317.7 305.9 337.7 302.1 358.1C295.1 397 268.1 422.4 236.4 435.6C222.8 441.2 207.8 444.8 192 446.6V480C192 497.7 177.7 512 160 512C142.3 512 128 497.7 128 480V445.1C127.6 445.1 127.1 444.1 126.7 444.9L126.5 444.9C102.2 441.1 62.07 430.6 35 418.6C18.85 411.4 11.58 392.5 18.76 376.3C25.94 360.2 44.85 352.9 60.1 360.1C81.9 369.4 116.3 378.5 136.2 381.6C168.2 386.4 194.5 383.6 212.3 376.4C229.2 369.5 236.9 359.5 239.1 347.5C241 336.8 239.6 330.7 237.8 326.9C235.9 322.9 232.2 318.4 224.9 313.5C208.6 302.8 183.8 295.6 151.6 286.9L148.8 286.1C120.4 278.4 85.58 268.9 59.76 251.8C45.65 242.4 32.43 229.7 24.22 212.1C15.89 194.3 14.08 174.3 17.95 153C25.03 114.1 53.05 89.29 85.96 76.73C98.98 71.76 113.1 68.49 128 66.73V32C128 14.33 142.3 0 160 0V0z"/></svg>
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
            
        </div>
    </body>
</template>
<script>
  import { BASE_API_URL } from '@/config'; 
  import $ from 'jquery';
export default {
    data() {
  return {
    hotkeys: [],
    categories: [],
    activeTab: 'hotkeys', 
    loading: true,
    error: null,
    showLinks: false,
    orderItems: [], 
    categoryProducts: [],
    selectedCategoryId: null,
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
methods: {
  
    async fetchProductsByCategory(categoryId) {
  const url = `${BASE_API_URL}/api/products?catId=${categoryId}`;
  const token = localStorage.getItem('authToken');
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    Authorization: `Bearer ${token}`,
  };

  try {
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
    const url = `${BASE_API_URL}/api/products/hotkeys`;
    const token = localStorage.getItem('authToken');
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Authorization: `Bearer ${token}`,
    };

    try {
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
  addToOrder(product) {
    // Check if item already exists in order
    const existingItem = this.orderItems.find(item => 
      item.id === product.id && 
      (!item.customizations || item.customizations.length === 0)
    );
    
    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.orderItems.push({
        id: product.id,
        name: product.languages[0].name,
        price: parseFloat(product.price),
        quantity: 1,
        customizations: [],
        note: ''
      });
    }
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
    const index = this.orderItems.indexOf(item);
    if (index > -1) {
      this.orderItems.splice(index, 1);
    }
  },

  customizeItem(item) {
    this.selectedItem = item;
    //$('#customizedish').modal('show');
    // const modal = document.getElementById('customizedish');
    // $(modal).modal('show');
  },
   clearCustomizations() {
    if (this.selectedItem) {
      this.selectedItem.customizations = [];
    }
  },

  saveCustomizations() {
    // Save customizations logic here
    //this.selectedItem = item
    // Get the modal element
    const modal = document.getElementById('customizedish');
    
    const triggerButton = this.$el.querySelector(`.customize[data-target="#customizedish"]`);
    
    // Hide the modal
    $(modal).modal('hide');
    
    $(modal).on('hidden.bs.modal', () => {
      if (triggerButton) {
        triggerButton.focus();
      }
    });
    console.log(this.selectedItem);
    if (this.selectedItem) {
    this.selectedItem.note = document.getElementById('item-notes').value;
  }
    console.log(this.selectedItem);
  },


},
computed: {
    netTotal() {
      return this.orderItems.reduce((total, item) => {
        return total + (item.price * item.quantity);
      }, 0);
    },
    tax() {
      return this.netTotal * 0.05; // Assuming 5% tax
    },
    grandTotal() {
      return this.netTotal + this.tax;
    }
  },
  async mounted() {
    const url = `${BASE_API_URL}/api/products/hotkeys`;
    const token = localStorage.getItem('authToken');
    await Promise.all([this.fetchHotkeys(), this.fetchCategories()]);
    console.log("token",token);
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Authorization: `Bearer ${token}`,
    };

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: headers,
      });

      if (response.ok) {
        const data = await response.json();
        this.hotkeys = data.data; 
        console.log('Hotkeys data:', data);
      } else {
        throw new Error('Failed to fetch hotkeys');
      }
    } catch (error) {
      // Handle errors
      console.error('API Error:', error);
      this.error = error.message || 'An error occurred while fetching hotkeys.';
    } finally {
      this.loading = false; 
    }
  },
};
</script>
