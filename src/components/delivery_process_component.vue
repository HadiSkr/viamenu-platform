<template>
  <div>
    <div id="takeawayproc" class="modal fade" tabindex="-1" role="dialog" aria-labelledby="takeawayproc" aria-hidden="true">
      <div class="modal-dialog" role="document">
        <div class="modal-content d-flex flex-column justify-content-start h-100">
          <div>
            <div class="modal-header">
<hr>            </div>
            <div class="modal-body1 d-flex flex-column w-100 justify-content-start">
              <div class="w-100 green">
                <!-- Search Section (shown when no customer selected) -->
                <div v-if="!selectedCustomer" class="modal-body1 d-flex flex-column justify-content-between">
                  <div class="">
                    <div class="searchbyphone d-flex flex-row">
                      <div class="infobox fieldOuter position-relative">
                        <input 
                          type="text" 
                          autocomplete="off" 
                          placeholder="Search by phone!!" 
                          id="search" 
                          v-model="searchQuery"
                          @input="filterCustomers"
                          @focus="showResults = true"
                          @blur="handleInputBlur"
                          class="search-input"
                        >
                        <label for="search">Search by phone!!</label>
                        <div class="dropdown-results" v-show="showResults && searchQuery">
                          <div id="list-customers">
                            <div 
                              v-for="customer in filteredCustomers" 
                              :key="customer.id" 
                              class="customer-item"
                              @mousedown.prevent="selectCustomer(customer)"
                            >
                              <span class="customer-phone">{{ customer.phone }}</span>
                              <span class="customer-name">{{ customer.name }}</span>
                              <span class="customer-area">{{ customer.area }}</span>
                            </div>
                            <div v-if="filteredCustomers.length === 0" class="no-results">
                              No customers found
                            </div>
                            <div class="dropdown-footer">
                              <div class="end-results">- End of results -</div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <span class="icon1 icon2" @click="openKeypad('search')">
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
                    </div>
                  </div>
                </div>

                <!-- Address Selection Section (shown when customer is selected) -->
                <div v-else class="address-selection">
                  <div class="customer-info mb-4">
                    <h4>{{ selectedCustomer.name }}</h4>
                    <p>{{ selectedCustomer.phone }}</p>
                  </div>
                  
                  <div class="address-list">
                    <h5 class="mb-3">Select Delivery Address:</h5>
                    <div 
                      v-for="(address, index) in customerAddresses" 
                      :key="index"
                      class="address-item"
                      :class="{ 'address-selected': selectedAddress === address }"
                      @click="selectAddress(address)"
                    >
                      <div class="address-title">{{ address.title || `Address ${index + 1}` }}</div>
                      <div class="address-details">
                        {{ address.area }}, {{ address.street }}, 
                        Bldg: {{ address.build }}, 
                        Floor: {{ address.floor }}, 
                        Flat: {{ address.flat }}
                      </div>
                    </div>
                    <button class="btn btn-secondary mt-3" @click="backToSearch">
                      Back to Search
                    </button>
                  </div>
                </div>
                
                <div class="action-buttons">
                  <div class="left-buttons">
                    <button class="cancel-btn" data-dismiss="modal" @click="closeModal"> 
                      Cancel
                    </button>
                    <button 
                      class="submit-btn" 
                      @click="submitForm" 
                      :disabled="!selectedCustomer || !selectedAddress"
                      v-if="selectedCustomer"
                    > 
                      Submit
                    </button>
                  </div>
                  <button 
                    class="add-new-btn" 
                    @mousedown.prevent="addNewCustomer"
                    v-if="!selectedCustomer"
                  >
                    Add New Customer
                  </button>
                </div>
              </div>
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
import Keypad from './keypad_popup_component.vue';
import $ from 'jquery';
import { Modal } from 'bootstrap';

export default {
  name: 'TakeawayProcModal',
  components: {
    Keypad
  },
  data() {
    return {
      searchQuery: '',
      customers: [],
      filteredCustomers: [],
      selectedCustomer: null,
      selectedAddress: null,
      customerAddresses: [],
      keypadModal: null,
      loading: false,
      error: null,
      showResults: false,
      isSubmitting: false
    };
  },
  async mounted() {
    $('#takeawayproc').modal('show');
    $('#takeawayproc').on('hidden.bs.modal', () => {
      this.$emit('close');
    });
    
    this.$nextTick(() => {
      const modalElement = this.$refs.keypad.$el;
      this.keypadModal = new Modal(modalElement);
    });

    await this.fetchCustomers();
  },
  beforeUnmount() {
    $('#takeawayproc').off('hidden.bs.modal');
    $('#takeawayproc').modal('hide');
  },
  methods: {
    async fetchCustomers() {
      this.$root.isLoading = true; 
          this.loading = true;
      try {
        const token = localStorage.getItem('authToken');
        const response = await fetch(`${this.$BASE_API_URL}/api/customers`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch customers');
        }

        const data = await response.json();
        this.customers = data.data;
      } catch (error) {
        console.error('Error fetching customers:', error);
        this.error = error.message;
      } finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
    },
    
    filterCustomers() {
      if (!this.searchQuery) {
        this.filteredCustomers = [];
        return;
      }
      
      const query = this.searchQuery.toLowerCase();
      this.filteredCustomers = this.customers.filter(customer => 
        customer.phone.toLowerCase().includes(query)
        || customer.name.toLowerCase().includes(query)
      );
    },
    async selectCustomer(customer) {
      this.loading = true;
      try {
        this.$root.isLoading = true; 
          this.loading = true;
        const token = localStorage.getItem('authToken');
        const response = await fetch(`${this.$BASE_API_URL}/api/customers/${customer.id}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch customer details');
        }

        const data = await response.json();
        this.selectedCustomer = data.data;
        this.customerAddresses = data.data.addresses || [];
        
        // Auto-select if only one address exists
        if (this.customerAddresses.length === 1) {
          this.selectedAddress = this.customerAddresses[0];
        }
      } catch (error) {
        console.error('Error fetching customer details:', error);
        this.error = error.message;
      } finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
    },
    
    selectAddress(address) {
      this.selectedAddress = address;
    },
    
    backToSearch() {
      this.selectedCustomer = null;
      this.selectedAddress = null;
      this.customerAddresses = [];
      this.searchQuery = '';
      this.filteredCustomers = [];
    },
    
    handleInputBlur() {
      setTimeout(() => {
        this.showResults = false;
      }, 200);
    },
    addNewCustomer() {
      this.$router.push('/addcustomer');
    },
    openKeypad(inputRef) {
      this.$refs.keypad.setTargetInput(document.getElementById(inputRef));
      this.keypadModal.show();
    },
    closeKeypad() {
      if (this.keypadModal) {
        this.keypadModal.hide();
      }
      this.removeBackdrop();
    },
    removeBackdrop() {
      const backdrops = document.querySelectorAll('.modal-backdrop');
      backdrops.forEach(backdrop => backdrop.remove());
      document.body.classList.remove('modal-open');
      document.body.style.paddingRight = '';
    },
    closeModal() {
      $('#takeawayproc').modal('hide');
    },
    // async submitForm() {
    //   if (!this.selectedCustomer || !this.selectedAddress) return;
      
    //   this.isSubmitting = true;
      
    //   try {
    //     const token = localStorage.getItem('authToken');
    //     const branchId = localStorage.getItem('branchId');
        
    //     if (!branchId) {
    //       throw new Error('Branch ID not found in local storage');
    //     }

    //     const orderData = {
    //       branchId: parseInt(branchId),
    //       type: 1,
    //       area: this.selectedAddress.area,
    //       street: this.selectedAddress.street,
    //       build: this.selectedAddress.build,
    //       floor: this.selectedAddress.floor,
    //       flat: this.selectedAddress.flat,
    //       customerId: this.selectedCustomer.id
    //     };

    //     const response = await fetch(`${this.$BASE_API_URL}/api/orders`, {
    //       method: 'POST',
    //       headers: {
    //         'Content-Type': 'application/json',
    //         'Authorization': `Bearer ${token}`
    //       },
    //       body: JSON.stringify(orderData)
    //     });

    //     if (!response.ok) {
    //       const errorData = await response.json();
    //       throw new Error(errorData.message || 'Failed to create order');
    //     }

    //     const result = await response.json();
        
    //     this.$emit('order-created', result.data);
    //     this.closeModal();
        
    //   } catch (error) {
    //     console.error('Error creating order:', error);
    //     this.error = error.message;
    //     this.$toast.error(`Order creation failed: ${error.message}`);
    //   } finally {
    //     this.isSubmitting = false;
    //   }
    // },
    async submitForm() {
  if (!this.selectedCustomer || !this.selectedAddress) return;

  this.isSubmitting = true;

  try {
    this.$root.isLoading = true; 
    this.loading = true;
    const deliveryData = {
      area: this.selectedAddress.area,
      street: this.selectedAddress.street,
      build: this.selectedAddress.build,
      floor: this.selectedAddress.floor,
      flat: this.selectedAddress.flat
    };

    this.$emit('submit', deliveryData);
    this.closeModal();

  } catch (error) {
    console.error('Error creating order:', error);
    this.error = error.message;
    this.$toast.error(`Order creation failed: ${error.message}`);
  } finally {
      this.$root.isLoading = false;
      this.loading = false;
    }
}

  }
};
</script>

<style scoped>
.address-item {
  padding: 15px;
  margin-bottom: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.2s;
}
#takeawayproc .modal-dialog{
  background-color: transparent !important;
}
.address-item:hover,
.address-selected {
  border-color: #007bff;
  background-color: #f8f9fa;
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.25);
}

.address-selected .address-title {
  color: #0056b3;
  font-weight: bold;
}
.address-selection {
  padding: 20px;
}

.customer-info {
  padding-bottom: 15px;
  border-bottom: 1px solid #eee;
}

.customer-info h4 {
  margin-bottom: 5px;
  color: #333;
}

.address-list {
  max-height: 300px;
  overflow-y: auto;
}

.address-item {
  padding: 15px;
  margin-bottom: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  cursor: pointer;
  transition: all 0.2s;
}

.address-item:hover {
  border-color: #007bff;
  background-color: #f8f9fa;
}

.address-title {
  font-weight: bold;
  margin-bottom: 5px;
  color: #007bff;
}

.address-details {
  color: #555;
  font-size: 0.9em;
}
.dropdown-results {
  position: absolute;
  width: 100%;
  max-height: 300px;
  overflow-y: auto;
  z-index: 1000;
  background: #2d3748; /* Dark background */
  border: 1px solid #4a5568;
  border-radius: 4px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  margin-top: 5px;
  color: white; /* White text for all items */
}

.customer-item {
  padding: 12px 15px;
  cursor: pointer;
  display: flex;
  gap: 15px;
  border-bottom: 1px solid #4a5568;
  transition: background-color 0.2s;
}

.customer-item:hover {
  background-color: #4a5568;
}

.customer-phone {
  font-weight: bold;
  min-width: 120px;
  color: #ffffff; /* Ensure white color */
}

.customer-name {
  flex-grow: 1;
  color: #e2e8f0; /* Lighter white */
}

.customer-area {
  color: #a0aec0; /* Grayish for less important info */
  min-width: 80px;
  text-align: right;
}

.no-results {
  padding: 12px 15px;
  color: #a0aec0;
  text-align: center;
  font-style: italic;
}

.dropdown-footer {
  padding: 8px 15px;
  background-color: #4a5568;
  border-top: 1px solid #4a5568;
}

.end-results {
  color: #a0aec0;
  text-align: center;
  font-size: 0.9em;
}
/* Improved search input */
.search-input {
  width: 100%;
  padding: 10px 15px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
}


.customer-item:hover {
  background-color: #f8f9fa;
}

.customer-phone {
  font-weight: bold;
  min-width: 120px;
}

.customer-name {
  flex-grow: 1;
}

.customer-area {
  color: #6c757d;
  min-width: 80px;
  text-align: right;
}

.no-results {
  padding: 12px 15px;
  color: #6c757d;
  text-align: center;
  font-style: italic;
}

.dropdown-footer {
  padding: 8px 15px;
  background-color: #f8f9fa;
  border-top: 1px solid #e0e0e0;
}

.end-results {
  color: #6c757d;
  text-align: center;
  font-size: 0.9em;
}

/* Action buttons styling */
.action-buttons {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
  padding-top: 15px;
  border-top: 1px solid #eee;
}

.left-buttons {
  display: flex;
  gap: 10px;
}

button {
  padding: 8px 20px;
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.cancel-btn {
  background-color: #f8f9fa;
  border: 1px solid #ddd;
  color: #333;
}

.cancel-btn:hover {
  background-color: #e9ecef;
}

.submit-btn {
  background-color: #28a745;
  border: 1px solid #28a745;
  color: white;
}

.submit-btn:disabled {
  background-color: #6c757d;
  border-color: #6c757d;
  cursor: not-allowed;
}

.submit-btn:not(:disabled):hover {
  background-color: #218838;
  border-color: #1e7e34;
}

.add-new-btn {
  background-color: #007bff;
  border: 1px solid #007bff;
  color: white;
}

.add-new-btn:hover {
  background-color: #0069d9;
  border-color: #0062cc;
}

</style>