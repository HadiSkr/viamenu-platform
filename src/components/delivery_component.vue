<template>
    <body class="pos class-1" id="takeaway">
            <!-- header -->
            <div class="header_row">
                <div class="logo_container ">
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
                    <div class="header">
                        <div class="">ALL BILLS</div>
                        <div class="d-flex flex-row justify-content-center p-1">
                            <input type="checkbox" class="toggle-button"> <span class="showpaidtxt">SHOW PAID</span>
                        </div>
                    </div>
                    <div class="cards-container d-flex flex-row flex-wrap ">
                        <div class="delivery-cards p-2 " v-for="order in deliveryOrders" :key="order.id">
                            <div class="d-flex flex-column align-items-center" @click="navigateToPos(order.id)">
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
                                <div class="order-no">  <span class="light">Order #: </span><span class="order-id heavy">{{ order.id }}</span></div>
                                <div class="customer d-flex flex-column align-items-center mt-2 ">
                                    <span class="light">Area: </span>
                                    <span class="customer-name heavy">{{ order.area }}</span>
                                </div>
                                <div class="amount mt-2 "><span class="light">Amount: </span><span class="amount-value heavy">{{ order.totalPay }} AED</span></div> 
                                <div class="driver d-flex flex-column align-items-center mt-2 ">
                                    <span class="light">Address: </span>
                                    <span class="customer-name heavy"> {{ order.build }}, Floor {{ order.floor }}, Flat {{ order.flat }}</span>
                                </div>
                                <div class="opencard mt-1">
                                    <span>OPEN</span>
                                </div>
                            </div>
                        </div>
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
            
        </body>
</template>

<script>
export default {
    data() {
        return {
            deliveryOrders: []
        }
    },
    mounted() {
        this.fetchDeliveryOrders();
    },
    methods: {
        navigateToPos(orderId) {
      this.$router.push({ name: "PosComponent" , params: { orderId: orderId}});
    },
        async fetchDeliveryOrders() {
            try {
                const token = localStorage.getItem('authToken'); 

                const response = await fetch(`${this.$BASE_API_URL}/api/orders/types?types=1`, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
          });
                const data = await response.json();
                if (data.status) {
                    this.deliveryOrders = data.data;
                }
            } catch (error) {
                console.error('Error fetching delivery orders:', error);
            }
        }
    }
}
</script>

<style scoped>
/* Your existing styles here */
</style>