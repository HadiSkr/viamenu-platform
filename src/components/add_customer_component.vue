<template>
  <div>
    <app-header />
  <div id="delivery" >
      <div class="modal-dialog" role="document">
          <div class="modal-content" >
              <div style="margin: 25px; background-color: rgba(82, 65, 76, 1); border-radius: 5px;height: 100%;">
                  <div class="modal-header">
                      <h5 class="modal-title" id="exampleModalLongTitle">NEW CUSTOMER</h5>
                  </div>
                  <div class="modal-body1 d-flex flex-column justify-content-between" >
                      <form @submit.prevent="handleRegister">
                          <div class="">
                              <!-- Basic Info -->
                              <div class="searchbyphone d-flex flex-row">
                                  <div class="infobox fieldOuter">
                                      <input 
                                          type="text" 
                                          autocomplete="off" 
                                          placeholder="Name"  
                                          id="name" 
                                          v-model="form.name"
                                          ref="nameInput"
                                          required
                                      >
                                      <label for="search">Name</label>
                                  </div>
                                  <span class="icon1 icon2" @click="openKeypad('nameInput')">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/></svg>
                                  </span>
                              </div>
                              
                              <div class="searchbyphone d-flex flex-row">
                                  <div class="infobox fieldOuter">
                                      <input 
                                          type="text" 
                                          autocomplete="off" 
                                          placeholder="Phone Number"  
                                          id="number" 
                                          v-model="form.phone"
                                          ref="phoneInput"
                                          required
                                      >
                                      <label for="search">Phone Number</label>
                                  </div>
                                  <span class="icon1 icon2" @click="opennumberpad">
                                      <svg version="1.1" width="47" height="47" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 512 512" style="enable-background:new 0 0 512 512;" xml:space="preserve">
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
                                        RD0ieG1wLmlpZDo0MjZBOTJGRjA4Q0QxMUVEQkM4M0FFNjRBQjhCM0Q0QiIgeG1wTU06RG9jdW1l
                                        bnRJRD0ieG1wLmRpZDo0MjZBOTMwMDA4Q0QxMUVEQkM4M0FFNjRBQjhCM0Q0QiI+IDx4bXBNTTpE
                                        ZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjQyNkE5MkZEMDhDRDExRURCQzgz
                                        QUU2NEFCOEIzRDRCIiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjQyNkE5MkZFMDhDRDExRURC
                                        QzgzQUU2NEFCOEIzRDRCIi8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBt
                                        ZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+REw/PgAAEttJREFUeNrs3dty68YOBUAhpf//5cmTK6d8
                                        bOtGDnHpfktlWyIhElgzkq1Ya9340aeFCSVU22J1VVsY5K4EhzfQ3x4r1PWUxwvXrNoCAkCGBvro
                                        eUJtDaxi16wwAAKAJioIqO3Auk4NsCAAaKIaqtqqrSAAAoAGqqGqrdoKAlDcP4a/Y1Rbxz2wtiAA
                                        GP6OVW1THqvaAgLAsMZUofmvwrV1jI4baBwAqg6oCg11uTbUVggAAYBZDVWDV1vXCAgAGtCw81FX
                                        tRUCQADQeHC9uGbdiyAAaDjdz01tUVsQADSaYeeotmrrHEEAYFgz1bzVFhAANFIMZNQWBACNpfs5
                                        q63aAo3dleBpj770RFNX24zDP0tt180XB4EAUKiRxpv/dm0491Bbg6pYbQEBoFUD/evnNVS13Rms
                                        jqjtOvn87QJAElU/A3Bmk4qkj7WrBmpbM1zEgY9jSIMAYHWafFCpLVGstnbFQAAYMaAMKrU9c/BF
                                        4dcNEABGNNKznmOprUGltoAdgPwNLtS2zHMttR1bWxAAEAKcZ8qBp7aAAKCRHjZcltcTtQUBYMpK
                                        SjN1fmoLCAAaKV7XloHTPQMIAGAAAwgAmrnz4hp2V0AAMKQAQAAAAQ9AAIDibHUDAgAAIADABN6O
                                        AASARGzLen0BBAAMKecFIAAAwtXZvDUCAgAggAACwL5Vw5XNrHsj7VJbq1RAAKB9KDLshCurfxAA
                                        NFONVG0ThjQAAcBAZvDruIo/n0AEAsC45jEtbFQ+31BbARkEAIMq63NE8serXNub2hr+IAAIARpp
                                        zvNfantqbasEIWBQADiriRw9UAyo8wbKKnh9qS0gAAxoqGc30Sj2uEcGoqoDKnttBVYY5F742OO2
                                        b9s+3vw5/q5RxrqG2qotCAD81SDPDiBXNtJd55atrh2C6+TaAi+o/hbAlSuK1fycY1hdJ6xQ1RZo
                                        EwBAcHW+wNAAMKm5hNo6VwABQPOm7vUTagsIABpN5vNTV7V1fiAAMLSRauRq67xAANB0hp6T2qot
                                        IABo6kPPRW3VVqABAUADGnoOaqu2hj8IABrR0GNXW7X96bgNfxAANKUBAyBcC2pr1Q8CgAY1N6yE
                                        118QBAQAjWpmE1XbeQHLlj8UN+3bAL8a1kp2PGqrtmoLCAADGmqordqqLSAAzGmoobZqW6y2hj4I
                                        ACMa6hlNNdT2lNoaTGoLCABbBvb64Gf5vT7qqraAAFAyGKCuaguU49sAAUAAAAAEAABAAAAABAAA
                                        QAAAAAQAAEAAAAAEAABAAAAABAAAQAAAAAQAAEAAAAAEAADgobsSvGx9+2/fua621eqqtoAA8ELD
                                        fOffarJqq7aAANCoeb7zmKG2aqu2gADQt3lqqmrbsbaCAAgAmqimmrauX88frlnXLCAAZBtQXZuq
                                        uqotUMikXwNcyRpp1gbf6fiX2qotMDsALMeotgKr2gKzAsAqdqzLsboO3GOAADBnQFVqqMs1obZC
                                        AAgAmtGsc1Bbte0YukEA0Nydi9o6HkAA0NSdk9qqrWsFBACGNlQNXW2dFwgAGg4GlWvW+YEAoNF0
                                        P0e1RW1BANBghp2r2qotIAAAhr/zBQFAY+l+zmoL0NhdCZ7y7DefGSBqm+k8ItHxdP6aZqjZfNcq
                                        21d3HHg0PDa17V3baPq6A3YAUq1KH/181W+hU1u1BZqr+hmAMxtUJH2sK1ZralunrlVqCwgA7QfU
                                        Wc25al2jyOvlmj33ce0ugAAwppFOH1bqet7gU1tgVACo2Eir1KLq6iyKXGcVr1khAAQAK1TNVG3d
                                        I6ODJggAGFTO89KBp7aAAKCRHjZcltcTtQUBYMJK6sqG1r2Zqq3zAwQAKMt71cIHCACAAQwIAGjm
                                        hhSfsLsCAoAhhdcXQAAAAAQAKM5WNyAAwEDejgAEAABAALiSbVmvL4AAgCHlvNjMWyMgAADCFSAA
                                        aKbkeV2tUt0zIAAk0aUhd2+kBoXaAgKAZlokFPlqZNQWBAA0UueZMKSpLSAAFG2mS23V1uvosxUg
                                        AORpHlWHRxSobdXhHwPPWbACAcAqRyNVV8HV8AcBwLD69DGXup5WW9dsrce1/Q8CQNomspI+VodG
                                        qrY1ApZgBQKAFevAVX+obena3obWFni1Ia1V+n7fdfBR9HjUtt+QPvpcsh0PsMldCdI1bbVtHrpv
                                        Mz/Bb/hDMtXfApjYVEJtnTPA9AAAgobzBYYGgEnNJdRWbQEEgFnNNNTWOaotIABoNNS/bkJtAQFA
                                        w8l8Xuqqts4LBACGNlINXW1dKyAAaD5Dz0Vt1RYQADT3oeegtmr71/ELMiAAaEaNB0G4JtS2YTAE
                                        AcBugAHVMGA5VscLDAsAVRqUlZ/aVgxYhj8UNenLgL4a1Up6XNVruxK/5mqrtsDgAJAxCIS6qqva
                                        AgLAnJVVNK/rTW3b1dbgBwGgZUPd0VRDbdVWbQEBYEZT1TzVVm0BAaBoU/1uaZZqq7aAAKDJorZq
                                        C5Tjy4AAQAAAAAQAAEAAAAAEAABAAAAABAAAQAAAAAQAAEAAAAAEAABAAAAABAAAQAAAAAQAAOCh
                                        uxI8bT3xb3znurpmr6WaAgLAAU30mZ/VaD+vrboee53+9POuUxAANNMTHzvU9rTHDfU85HEFARAA
                                        NFNNVm0H1nJ6YAUBwHAyrNRWLQUBEAAMJw1WbefWcwkB0M+kXwNcju20Y1fb/vVcxa9TYGgAWEWO
                                        camr118tAQHAUHWcM64FtQQEACuVEseutmppNwAEAI1p2DmorVoKASAAaEhWq2qrlkIACAAakdWq
                                        2qolIABoQFaraquWgACA1arX0DkCAoCmw6jrxzUKCAAaa5lzVVt1dL4gAAAIASAAzG4ycbvuy1GW
                                        2pY656sHoS/xAX50V4KPmmhc1PDP/na2dXFdf/p/FVeUK+l1ujNECiAgAJRrrvHhz9kCPba2sem1
                                        rzi0ImkthQBIzGcAjh3+3x+j4ip9nVzXSPL6dFj9H1FPwxkEAKv/k4a2BntOHc4MWGtYPaPo/QrY
                                        AUjfBENtR9W2wi7KzkAFCAAjB9SZz7GSP17l2rpOAQFg0OpKc3W+n15nq0Etw30LAoAhhdfRuQEC
                                        gMaqmavt5lVuNHr97AKAAEDCpqo5MzWsggAwaNhd3dy6N9YutV0XXZsGMCAAgNV3q+Ow0wQCAAAg
                                        AFjhOS+y1tBrCgKABovX9we2tdULBACgZTgVmkEAAAAEAABAAIAEVtHnyr7N7m0AEAAMCAAQABBC
                                        hCsAAQBAUAQBQAOi6uu68z1v768DAsCAJtk9fAhXAAKAQVUkFIXXE0AAwJBynnQNikDRAFD560mn
                                        DcXKtTXoAAHAoEr7HJH88SrXFkAAEAIMKLUFEAAMKgNKbQEEgEuc+f7sSvpYu2qgtt7/Bwa4K8Gf
                                        wyU+/HnUFkAAOGGVdvYwWC+sCtfmc1dbq38AOwAbV66oLUB51T8EOHG1FmrrnAGmBwBNG9cRwNAA
                                        YEgZigAMDQATBlWorXMEEABmNfFQW+cGIABo5rheAASA5k09HIfzARAArFAdDwACwB+DKhqcg+Ny
                                        bQAIAEOGVYUBFYVrC8BtxlsA4Vgdr+EPMC8AVGn+obZqC7DLpC8D+hoCK+lxqa3aAggAA4ZVqK3a
                                        AggAc4ZVqK3aAggAeYbV2QNr8tfrqiuAADAmDBhMv9dCbQEEgDJDC7UFaMOfAgYAAQAAEAAAAAEA
                                        ABAAAAABAAAQAAAAAQAAEAAAAAEAABAAAAABAAAQAAAAAQAAEAAAAAEAAPh/dyUAClpv/lwoHQgA
                                        wIyh/9tjCAMIAACNh74wAAIAYPD/+XyCAAIAwIDBLwggAAAMHvyCAOP4NUDA8K95bCAAAGUH/ypy
                                        nCAAAAgrIAAATAsCIAAACAEgAAAIASAAAAgBIAAACAEgAAAAAgCAXQAQAACEABAAAIBD+TIgoIu4
                                        eFW+br48CAEAYPvAzxAIhADK8BYAUHHwx8afeycEgAAAcPHgf7QzAAIAQOLhnzFMgAAAUGT473hs
                                        bwMgAAAkHf47nwMEAIAhg9kuAAIAQPLhbxcAAQBg6Mr/jOe1C4AAAFBgJW4nAAEAABAAAKasvo8+
                                        Dm8DIAAAJB/+IAAACCQgAAAYtiAAAAgmL/A5ANK5KwFAep8GCLssCABA21W2of/cY6k5AgBA46H/
                                        6DkEAQEAgF/E5qF8VdgQBgbyIUDgyuFqxZ/jA4I+pGgHAIChA9dbA3YAABi82rYbYAcAgKGD1W6A
                                        HQAAhBYEAACEAAQAAIQABAAAhAAEAACEAAQAAIQABAAAQAAAwC4AAgAAQgACAABwKH8KGKCeR3+i
                                        d9fqfN38uWABAIBLh/5P/3ZHEBACBAAALh78VwYBivEZAICew/+Mx/lrFwA7AAAkHNh2A7ADADBs
                                        +O94fMHCDgADvHuj+6AQ5LhHwsBGAGBnql+CAbQOyH4jQADA0H/7+TQPDH+7AAgANB76wgDkCB7r
                                        hHvYvVuADwGyEq8CMh8bVF79Z3p+BAAGr/oFAQx/EAAwUMsHFqg2/AURAQCrfuEFENYFAKz6nQ9M
                                        WXHbBRAAkMadG0B3fg3Q8O9yjlYvWP3P7WdqKgAweHUsBMAx4WQluCfXAf9ePxAADH8hABjYr/xR
                                        MQHAzSQEAMN7lTDwAx8CRFOBfQyf/+7RNfC5BQAMP3WAkSEl0/Ad3yMEAIQAYOr9OHo3QABwg6kJ
                                        MH3IjuwTPgTIUSLxTeWDgWCwPnusY3qFAOBGO2LQVwgFQgCgV/wPbwHwyjCPAx8nLrqxAfQKAYCN
                                        g3/3YwsBgF4hALhQkw/nq3YEAMaGAAGA3wbyVc8bbmpACBAAEEDc1IAQIADQePUvBAAIAFw0xLK9
                                        D+9zAYBdAAGAocJNDQgBAgBCgJsa4AD+EiCVQoBBDRYBVwf5Nn8p0A4AdgLsAkDW+/2VXw3e+fdE
                                        WvQLAQAhQAiATve5PywmAKA5AEVX/RX6RPkFgwAAdgGga7C3GyAAuGmctxAAg/vYWY9fulcIAFS+
                                        mCV7MPz1CwEAzUOyB/evhZMAAIDhbxdAAKB1mrULAO5ZIUAAQEMRAsDwt3ASANxQhh6AXQABADe1
                                        QAQGrxAgANBv6AkBAAKAZA2gR1k0CQDYBbALAFg4CQAIAYD7UQDATYZdANA3BQCwCwDQt1cKANKs
                                        etgFAD3JDgAYegACABJ3jxBgFwBAAACALYsmAQC7AHYBAAQAACxEEACwC6AZAQgACAEACABgFwBA
                                        AMAugBAAIABg6AEgAHAFuwAAAgCGHgACAFNCgN8IABAAYHQYAhAAsAsAgAAAdgEABADsAuD6AwQA
                                        NGF1ABAAKMsugMAECABo5uqAWoMAgF0ADHFAAEAzV4dR9Qo1hjzuSgAcFAKWYAUCADUb+ZFb96to
                                        4z+6DnYEgJS8BQCwJ9gISAgAjFnBWUkDCAAwNggBCAAYfjDwvnBfIQAwjrcBAAQAGLPiwzXhWkIA
                                        wPCDRvdGnPBvYTt/B4Ad/E0AOofkJTwjANCtwRl+8FoYgDK8BQAAAgCcpupugtUdIAAwjuEHIAAA
                                        AAIAdgFe520AAAEAABAAAAABgFS8DeBtAEAAAAAEAABAAKAtW+BqgGsdAQA+4jsGQIhAAADAAEcA
                                        QENQA3CfIADQlrcBoMYgjzd+hgLuSgDAk0N9GfwCAABzgwANeAsADQBAAICt/FlgAAEAABAAAAAB
                                        gFRsgQMIAPARnwMAEAAAAAEAK2AABAAAQACgD98LACAAAAACAJn5HACAAAAACADwmoqfA7ADAggA
                                        AIAAwBxWwQACAAAgAAAAAgA84A8CAQgAAIAAQGbh3NUPEAAAwx8QAMAQBxAA4G9VPwgYLwaBV/89
                                        gACAVXDhOhj8QAp3JQBhCLADAAAIAACAAAB7+IuAAAIAhXjvG0AAAAAEAABAAAAABAD4zgcBAQQA
                                        CvFBQAABAAAQAAAAAQAAEAAAAAEA/CYAgABAJX4TACC5uxIARe3cIRJqEQAABgz8R88tEFCetwAA
                                        w/+94/EZFQQAgEHDv8qxgQCA5o/X3zUKAgB7eI8UgxUEAABAAADoxW4FAgAAIAAAAAIAvMX2KoAA
                                        QCF+EwBAAAAQdkEAAAAEAACrahAAAAQVEADAbwIYro4PBAA0cKZdQ+HahmPdlQAoGCZXgmMAAQDA
                                        IIZavAUAAAIAACAAQC5+EwBAAKAQ79cCCAAAgAAAAAgAAIAAAN/5ICCAAAAACAAAgAAAAAgAAIAA
                                        wGb+GBCAAAAACAAAwFZ3JQCSqf63HrzdhQAAMGTo/3YuwgBpeQsAKyOuHpar+fmBAAAwNOSAAAAf
                                        sotgMIL+JADgBsHwd77oTQIA3W804QHIGgLK9ScBAOkcYCABgCsHerzwb6E6bwP0603v/Ps0/B0A
                                        Mq3s/f40kL03telPAgBZbzhwfeO1O5G3AABgIAEAAAQAgC1sh4MAACDwgAAAGIqAAAAIAc4RjufX
                                        AIEsA3I1PS9I6V8BBgDSmpgPE5GiqwAAAABJRU5ErkJggg==" transform="matrix(1 0 0 1 -0.0233 -0.2326)">
                                        </image>
                                      </svg>
                                  </span>
                                  <NumericKeypad 
                                      ref="numericKeypad"
                                      :target-input="$refs.phoneInput"
                                      @update:value="updatePhoneNumber"
                                      @cancel="closeKeypad"
                                  />
                              </div>
                              
                              <!-- Credit Checkbox -->
                              <div class="searchbyphone d-flex flex-row align-items-center" style="margin-bottom: 15px;">
                                  <input 
                                      type="checkbox" 
                                      id="credit" 
                                      v-model="form.credit"
                                      style="margin-right: 10px; width: 20px; height: 20px;"
                                  >
                                  <label for="credit" style="margin-bottom: 0;">Credit Customer</label>
                              </div>
                              
                              <!-- Address Sections -->
                              <div class="address-section">
                                            <h6 style="color: white; margin-bottom: 15px;">
                                            Primary Address (Required)
                                            </h6>                      
                                            <div class="searchbyphone d-flex flex-row">
                                                <div class="infobox fieldOuter">
                                                    <input 
                                                    type="text" 
                                                    autocomplete="off" 
                                                    placeholder="Address Title (Required)"  
                                                    v-model="form.addresses[0].title"
                                                    required
                                                    >
                                                    <label for="search">Address Title</label>
                                                </div>
                                      <span class="icon1 icon2" @click="openKeypad('nameInput')">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/></svg>
                                  </span>
                                  </div>
                                  
                                  <div class="searchbyphone d-flex flex-row">
                                      <div class="infobox fieldOuter">
                                          <input 
                                              type="text" 
                                              autocomplete="off" 
                                              :placeholder="'Area' + (index === 0 ? ' (Required)' : '')"  
                                              v-model="form.addresses[0].area"
                                              :required="index === 0"
                                          >
                                          <label for="search">Area</label>
                                      </div>
                                      <span class="icon1 icon2" @click="openKeypad('nameInput')">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/></svg>
                                  </span>
                                  </div>
                                  
                                  <div class="searchbyphone d-flex flex-row">
                                      <div class="infobox fieldOuter">
                                          <input 
                                              type="text" 
                                              autocomplete="off" 
                                              :placeholder="'Street' + (index === 0 ? ' (Required)' : '')"  
                                              v-model="form.addresses[0].street"
                                              :required="index === 0"
                                          >
                                          <label for="search">Street</label>
                                      </div>
                                      <span class="icon1 icon2" @click="openKeypad('nameInput')">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/></svg>
                                  </span>
                                  </div>
                                  
                                  <div class="searchbyphone d-flex flex-row">
                                      <div class="infobox fieldOuter">
                                          <input 
                                              type="text" 
                                              autocomplete="off" 
                                              :placeholder="'Building' + (index === 0 ? ' (Required)' : '')"  
                                              v-model="form.addresses[0].build"
                                              :required="index === 0"
                                          >
                                          <label for="search">Building</label>
                                      </div>
                                      <span class="icon1 icon2" @click="openKeypad('nameInput')">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/></svg>
                                  </span>
                                  </div>
                                  
                                  <div class="searchbyphone d-flex flex-row">
                                      <div class="infobox fieldOuter">
                                          <input 
                                              type="text" 
                                              autocomplete="off" 
                                              :placeholder="'Floor' + (index === 0 ? ' (Required)' : '')"  
                                              v-model="form.addresses[0].floor"
                                              :required="index === 0"
                                          >
                                          <label for="search">Floor</label>
                                      </div>
                                      <span class="icon1 icon2" @click="openKeypad('nameInput')">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/></svg>
                                  </span>
                                  </div>
                                  
                                  <div class="searchbyphone d-flex flex-row">
                                      <div class="infobox fieldOuter">
                                          <input 
                                              type="text" 
                                              autocomplete="off" 
                                              :placeholder="'Flat' + (index === 0 ? ' (Required)' : '')"  
                                              v-model="form.addresses[0].flat"
                                              :required="index === 0"
                                          >
                                          <label for="search">Flat</label>
                                      </div>
                                      <span class="icon1 icon2" @click="openKeypad('nameInput')">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/></svg>
                                  </span>
                                  </div>
                              </div>

                              <div class="address-section" v-if="showAddress2">
                                            <h6 style="color: white; margin-bottom: 15px;">
                                                Additional Address 2
                                            </h6>                      
                                            <div class="searchbyphone d-flex flex-row">
                                                <div class="infobox fieldOuter">
                                                    <input 
                                                    type="text" 
                                                    autocomplete="off" 
                                                    placeholder="Address Title (Required)"  
                                                    v-model="form.addresses[1].title"
                                                    required
                                                    >
                                                    <label for="search">Address Title</label>
                                                </div>
                                      <span class="icon1 icon2" @click="openKeypad('nameInput')">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/></svg>
                                  </span>
                                  </div>
                                  
                                  <div class="searchbyphone d-flex flex-row">
                                      <div class="infobox fieldOuter">
                                          <input 
                                              type="text" 
                                              autocomplete="off" 
                                              :placeholder="'Area' + (index === 0 ? ' (Required)' : '')"  
                                              v-model="form.addresses[1].area"
                                              :required="index === 0"
                                          >
                                          <label for="search">Area</label>
                                      </div>
                                      <span class="icon1 icon2" @click="openKeypad('nameInput')">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/></svg>
                                  </span>
                                  </div>
                                  
                                  <div class="searchbyphone d-flex flex-row">
                                      <div class="infobox fieldOuter">
                                          <input 
                                              type="text" 
                                              autocomplete="off" 
                                              :placeholder="'Street' + (index === 0 ? ' (Required)' : '')"  
                                              v-model="form.addresses[1].street"
                                              :required="index === 0"
                                          >
                                          <label for="search">Street</label>
                                      </div>
                                      <span class="icon1 icon2" @click="openKeypad('nameInput')">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/></svg>
                                  </span>
                                  </div>
                                  
                                  <div class="searchbyphone d-flex flex-row">
                                      <div class="infobox fieldOuter">
                                          <input 
                                              type="text" 
                                              autocomplete="off" 
                                              :placeholder="'Building' + (index === 0 ? ' (Required)' : '')"  
                                              v-model="form.addresses[1].build"
                                              :required="index === 0"
                                          >
                                          <label for="search">Building</label>
                                      </div>
                                      <span class="icon1 icon2" @click="openKeypad('nameInput')">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/></svg>
                                  </span>
                                  </div>
                                  
                                  <div class="searchbyphone d-flex flex-row">
                                      <div class="infobox fieldOuter">
                                          <input 
                                              type="text" 
                                              autocomplete="off" 
                                              :placeholder="'Floor' + (index === 0 ? ' (Required)' : '')"  
                                              v-model="form.addresses[1].floor"
                                              :required="index === 0"
                                          >
                                          <label for="search">Floor</label>
                                      </div>
                                      <span class="icon1 icon2" @click="openKeypad('nameInput')">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/></svg>
                                  </span>
                                  </div>
                                  
                                  <div class="searchbyphone d-flex flex-row">
                                      <div class="infobox fieldOuter">
                                          <input 
                                              type="text" 
                                              autocomplete="off" 
                                              :placeholder="'Flat' + (index === 0 ? ' (Required)' : '')"  
                                              v-model="form.addresses[1].flat"
                                              :required="index === 0"
                                          >
                                          <label for="search">Flat</label>
                                      </div>
                                      <span class="icon1 icon2" @click="openKeypad('nameInput')">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/></svg>
                                  </span>
                                  </div>
                              </div>
                         <div class="address-section" v-if="showAddress3">
                                <h6 style="color: white; margin-bottom: 15px;">
                                Additional Address 3
                                </h6>                   
                                <div class="searchbyphone d-flex flex-row">
                                <div class="infobox fieldOuter">
                                    <input 
                                    type="text" 
                                    autocomplete="off" 
                                    placeholder="Address Title"  
                                    v-model="form.addresses[2].title"
                                    >
                                    <label for="search">Address Title</label>
                                </div>
                                      <span class="icon1 icon2" @click="openKeypad('nameInput')">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/></svg>
                                  </span>
                                  </div>
                                  
                                  <div class="searchbyphone d-flex flex-row">
                                      <div class="infobox fieldOuter">
                                          <input 
                                              type="text" 
                                              autocomplete="off" 
                                              :placeholder="'Area' + (index === 0 ? ' (Required)' : '')"  
                                              v-model="form.addresses[2].area"
                                              :required="index === 0"
                                          >
                                          <label for="search">Area</label>
                                      </div>
                                      <span class="icon1 icon2" @click="openKeypad('nameInput')">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/></svg>
                                  </span>
                                  </div>
                                  
                                  <div class="searchbyphone d-flex flex-row">
                                      <div class="infobox fieldOuter">
                                          <input 
                                              type="text" 
                                              autocomplete="off" 
                                              :placeholder="'Street' + (index === 0 ? ' (Required)' : '')"  
                                              v-model="form.addresses[2].street"
                                              :required="index === 0"
                                          >
                                          <label for="search">Street</label>
                                      </div>
                                      <span class="icon1 icon2" @click="openKeypad('nameInput')">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/></svg>
                                  </span>
                                  </div>
                                  
                                  <div class="searchbyphone d-flex flex-row">
                                      <div class="infobox fieldOuter">
                                          <input 
                                              type="text" 
                                              autocomplete="off" 
                                              :placeholder="'Building' + (index === 0 ? ' (Required)' : '')"  
                                              v-model="form.addresses[2].build"
                                              :required="index === 0"
                                          >
                                          <label for="search">Building</label>
                                      </div>
                                      <span class="icon1 icon2" @click="openKeypad('nameInput')">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/></svg>
                                  </span>
                                  </div>
                                  
                                  <div class="searchbyphone d-flex flex-row">
                                      <div class="infobox fieldOuter">
                                          <input 
                                              type="text" 
                                              autocomplete="off" 
                                              :placeholder="'Floor' + (index === 0 ? ' (Required)' : '')"  
                                              v-model="form.addresses[2].floor"
                                              :required="index === 0"
                                          >
                                          <label for="search">Floor</label>
                                      </div>
                                      <span class="icon1 icon2" @click="openKeypad('nameInput')">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/></svg>
                                  </span>
                                  </div>
                                  
                                  <div class="searchbyphone d-flex flex-row">
                                      <div class="infobox fieldOuter">
                                          <input 
                                              type="text" 
                                              autocomplete="off" 
                                              :placeholder="'Flat' + (index === 0 ? ' (Required)' : '')"  
                                              v-model="form.addresses[2].flat"
                                              :required="index === 0"
                                          >
                                          <label for="search">Flat</label>
                                      </div>
                                      <span class="icon1 icon2" @click="openKeypad('nameInput')">
                                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><path d="M512 448H64c-35.35 0-64-28.65-64-64V128c0-35.35 28.65-64 64-64h448c35.35 0 64 28.65 64 64v256C576 419.3 547.3 448 512 448zM128 180v-40C128 133.4 122.6 128 116 128h-40C69.38 128 64 133.4 64 140v40C64 186.6 69.38 192 76 192h40C122.6 192 128 186.6 128 180zM224 180v-40C224 133.4 218.6 128 212 128h-40C165.4 128 160 133.4 160 140v40C160 186.6 165.4 192 172 192h40C218.6 192 224 186.6 224 180zM320 180v-40C320 133.4 314.6 128 308 128h-40C261.4 128 256 133.4 256 140v40C256 186.6 261.4 192 268 192h40C314.6 192 320 186.6 320 180zM416 180v-40C416 133.4 410.6 128 404 128h-40C357.4 128 352 133.4 352 140v40C352 186.6 357.4 192 364 192h40C410.6 192 416 186.6 416 180zM512 180v-40C512 133.4 506.6 128 500 128h-40C453.4 128 448 133.4 448 140v40C448 186.6 453.4 192 460 192h40C506.6 192 512 186.6 512 180zM128 276v-40C128 229.4 122.6 224 116 224h-40C69.38 224 64 229.4 64 236v40C64 282.6 69.38 288 76 288h40C122.6 288 128 282.6 128 276zM224 276v-40C224 229.4 218.6 224 212 224h-40C165.4 224 160 229.4 160 236v40C160 282.6 165.4 288 172 288h40C218.6 288 224 282.6 224 276zM320 276v-40C320 229.4 314.6 224 308 224h-40C261.4 224 256 229.4 256 236v40C256 282.6 261.4 288 268 288h40C314.6 288 320 282.6 320 276zM416 276v-40C416 229.4 410.6 224 404 224h-40C357.4 224 352 229.4 352 236v40C352 282.6 357.4 288 364 288h40C410.6 288 416 282.6 416 276zM512 276v-40C512 229.4 506.6 224 500 224h-40C453.4 224 448 229.4 448 236v40C448 282.6 453.4 288 460 288h40C506.6 288 512 282.6 512 276zM128 372v-40C128 325.4 122.6 320 116 320h-40C69.38 320 64 325.4 64 332v40C64 378.6 69.38 384 76 384h40C122.6 384 128 378.6 128 372zM416 372v-40C416 325.4 410.6 320 404 320h-232C165.4 320 160 325.4 160 332v40C160 378.6 165.4 384 172 384h232C410.6 384 416 378.6 416 372zM512 372v-40C512 325.4 506.6 320 500 320h-40C453.4 320 448 325.4 448 332v40C448 378.6 453.4 384 460 384h40C506.6 384 512 378.6 512 372z"/></svg>
                                  </span>
                                  </div>
                              </div>
                              <div class="add-address-btn-container" v-if="!showAddress3">
    <button 
      class="add-address-btn"
      @click="addAddress"
    >
      + Add Another Address
    </button>
  </div>
                          </div>
                          
                          <div class="buttons d-flex flex-row justify-content-between">
                              <div class="cancle" data-dismiss="modal" @click="clearForm"> 
                                  <span>Cancel</span>
                              </div>
                              <div class="submit" @click="handleRegister"> 
                                  <span>Submit</span>
                              </div>
                          </div>
                      </form>
                  </div>
              </div>
          </div>
      </div>
  </div>
  <Keypad 
    ref="keypad"
    :target-input="$refs[inputRef]"
    @cancel="closeKeypad"
/>
  </div>
</template>

<script>
import NumericKeypad from './NumericKeypad.vue';
import Keypad from './keypad_popup_component.vue';
import { Modal } from 'bootstrap'; 

export default {
  components: {
      Keypad,
      NumericKeypad
  },
  data() {
      return {
          form: {
              name: '',
              phone: '',
              credit: false,
              addresses: [
                  {
                      title: 'Home',
                      area: '',
                      street: '',
                      build: '',
                      floor: '',
                      flat: ''
                  },
                  {
                      title: '',
                      area: '',
                      street: '',
                      build: '',
                      floor: '',
                      flat: ''
                  },
                  {
                      title: '',
                      area: '',
                      street: '',
                      build: '',
                      floor: '',
                      flat: ''
                  }
              ]
          },
          currentInput: null,
          currentDate: '',
          currentTime: '',
          showAddress2: false,
          showAddress3: false,
      };
  },
  mounted() {
      this.$nextTick(() => {
          const modalElement = this.$refs.numericKeypad?.$el;
          if (modalElement) {
              this.numberModal = new Modal(modalElement);
          }
      });
      this.$nextTick(() => {
          const modalElement = this.$refs.keypad.$el;
          this.keypadModal = new Modal(modalElement);
      });
  },
  methods: {
    addAddress() {
      if (!this.showAddress2) {
        this.showAddress2 = true;
      } else if (!this.showAddress3) {
        this.showAddress3 = true;
      }
    },
    handlecancel() {
      this.$router.push('/customers'); 
    },
    closeKeypad() {
  if (this.keypadModal) {
    this.keypadModal.hide();
  }
  if (this.numberModal) {
    this.numberModal.hide();
  }
  this.removeBackdrop();
},
removeBackdrop() {
  const backdrops = document.querySelectorAll('.modal-backdrop');
  backdrops.forEach(backdrop => backdrop.remove());
  document.body.classList.remove('modal-open');
  document.body.style.paddingRight = '';
},
      updatePhoneNumber(value) {
          this.form.phone = value;
          this.closeKeypad();
      },

      openKeypad(inputRef) {
          this.$refs.keypad.setTargetInput(this.$refs[inputRef]);
          this.keypadModal.show();
      },
      opennumberpad() {
          this.$refs.keypad.setTargetInput(this.$refs.phoneInput);
          this.numberModal.show();
      },
      updateDateTime() {
          const now = new Date();
          this.currentDate = now.toLocaleDateString('en-GB', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
          });
          this.currentTime = now.toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
              hour12: true,
          });
      },
      startDateTimeUpdate() {
          setInterval(() => {
              this.updateDateTime();
          }, 1000);
      },
      async handleRegister() {
          // Filter out empty additional addresses
          const addressesToSend = this.form.addresses.filter((addr, index) => {
              // First address is required
              if (index === 0) return true;
              
              // For additional addresses, only include if at least one field is filled
              return addr.title || addr.area || addr.street || addr.build || addr.floor || addr.flat;
          });
          
          const payload = {
              name: this.form.name,
              phone: this.form.phone,
              registration_date: new Date().toISOString().split('T')[0], // YYYY-MM-DD format
              credit: this.form.credit,
              addresses: addressesToSend
          };
          
          console.log('Sending payload:', payload);

          try {
              const token = localStorage.getItem('authToken'); 

              const response = await fetch(`${this.$BASE_API_URL}/api/customers`, {
                  method: 'POST',
                  headers: {
                      'Content-Type': 'application/json',
                      Authorization: `Bearer ${token}`,
                  },
                  body: JSON.stringify(payload),
              });

              const data = await response.json();

              if (response.ok) {
                this.$toast.success('Registration successful!');
                  this.$router.push('/customers'); 
              } else {
                this.$toast.error('Registration failed: ' + (data.message || 'Unknown error'));
              }
          } catch (error) {
              console.error('Error:', error);
              this.$toast.error('An error occurred. Please try again.');
          }
      },
      clearForm() {
        this.handlecancel();
          this.form = {
              name: '',
              phone: '',
              credit: false,
              addresses: [
                  {
                      title: 'Home',
                      area: '',
                      street: '',
                      build: '',
                      floor: '',
                      flat: ''
                  },
                  {
                      title: '',
                      area: '',
                      street: '',
                      build: '',
                      floor: '',
                      flat: ''
                  },
                  {
                      title: '',
                      area: '',
                      street: '',
                      build: '',
                      floor: '',
                      flat: ''
                  }
              ]
          };
      },
  },
};
</script>

<style scoped>
.add-address-btn-container {
  margin-bottom: 20px;
  text-align: center;
}

.add-address-btn {
  background-color: transparent;
  color: #fff;
  border: 1px dashed #fff;
  padding: 8px 20px;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.3s;
}

.add-address-btn:hover {
  background-color: rgba(255, 255, 255, 0.1);
  border-style: solid;
}
.address-section {
  background-color: rgba(255, 255, 255, 0.1);
  padding: 15px;
  border-radius: 5px;
  margin-bottom: 20px;
}
</style>