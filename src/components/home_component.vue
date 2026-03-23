<template>
<body class="class-1">
    <div class=" d-flex flex-column " id="home">
            <AppHeader />
        <div class="home_body d-flex flex-column justify-content-between ">
            <div class="d-flex flex-column flex-md-row justify-content-between">
                <div class="left  d-flex flex-column justify-content-between">
                    <div class="d-flex flex-column">
                        <div class="homerow d-flex flex-column">
                            <div class="txthead d-flex flex-row">
                                Start
                            </div>
                            <div class="first-row d-flex flex-row flex-wrap">
                                <div  @click="$router.push('/pos')" class="left_card left1 d-flex flex-column justify-content-center align-items-center">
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
                                    RD0ieG1wLmlpZDpENEQ2RjJGMDBDRTQxMUVEODg5QkNERkMwMzdFQzFENiIgeG1wTU06RG9jdW1l
                                    bnRJRD0ieG1wLmRpZDpENEQ2RjJGMTBDRTQxMUVEODg5QkNERkMwMzdFQzFENiI+IDx4bXBNTTpE
                                    ZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOkQ0RDZGMkVFMENFNDExRUQ4ODlC
                                    Q0RGQzAzN0VDMUQ2IiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOkQ0RDZGMkVGMENFNDExRUQ4
                                    ODlCQ0RGQzAzN0VDMUQ2Ii8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBt
                                    ZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+az0glQAAD4ZJREFUeNrs3cFuVMkSRVHX/3/0RSBkMcCG
                                    svNW5omz1uANu3FVROS29EQ/rut6AwC6PAQAAAgAAEAAAAACAAAQAACAAAAABAAAIAAAAAEAAAgA
                                    AEAAAAACAAAQAACAAAAABAAAIAAAAAEAAAgAABAAAIAAAAAEAAAgAAAAAQAACAAAQAAAAAIAABAA
                                    AIAAAAAEAAAgAAAAAQAACAAAQAAAAAIAABAAACAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAA
                                    AAABAAAIAABAAAAAAgAAEAAAgAAAAAQAAHBaAKgQIO5++ggQAB59QAyAAPDwA0IABICHHxACUBoA
                                    Hn9ABEBZAHj8AREAZQHg8QdEAJQFgMcfQARQFgAefwARQFkAePwBRABlAeDxBxAACAAARADTA8Dj
                                    DyACEAAACACmB4DHH0AAIAAAEAEIAEsB5Fv9i45bR3wAePwBIeDeIQAsAyAC3D0EgCUARIDbhwCw
                                    AIAAcP8QABYAaI4A9w8BACAAQAAACAAQAAACAAQAgAAAAQAgAEAAAAgAEAAAAgAEAIAAAAEA4P4h
                                    ACwAgPuHAAhdgMvXCvfdjMMf1LR7IwAQAB5+qI+AK/DPLwAQAJsXwOMP2RFwhf75BQACQACACAjb
                                    3xNujwBAAHj8QQAE/gwCAAEgAEAEBO6vAEAACABAAAgABIAAAASAAEAACABAAAgABIAAAASAAEAA
                                    CAAQAKE7LAAQAAIA2PR4CQAQAAIACgNg5x4LAASAAAA2PlwCAASAAICih3/3PgsABIAAAA56qFL+
                                    y4ACAAFgAYEN3B8QABYQBID7AwLAAoIAcH9AAFhAEADuDwgACwgCwP1BAFhAQAC4PwgACwgIAPcH
                                    AWABAQHg/iAALCAgAFb9+7fcfWODALAMIAD6AsD9QwBYABAA5QHgBgoAAQAIgNIAcAsFgAAABEBx
                                    ALiHAkAAAAKgNADcRAEgAAABIAAQAAIAEAAtAeAuCgABAAiA0gBwGwWAAAAEgABAAAgAQAAIAASA
                                    AAAEwOw3wogJAAEACAABgAAQAIAAEAAIAAEACAABgAAQAIAAEAAIAAEACIA998d9RAAYcBAAAsB9
                                    RAAYcBAAAsB9FAAWEBAAAsB9FAAWEBAAAsB9FAAWEBAAAgABYAEBASAAEAAWEBAAAgABYAHnHkrC
                                    dttcuz/uIwKgd8A9+phxAWB2EAAlA+7Rp+mYuz/uIwLAgHv8MfPuj/uIAOgacA8/rYfd/XEfEQC1
                                    A+7xx/y7P+4jAqBswD3+tEeA++M+IgDqBtzjjwhwf9xHBEDZgHv8EQHuj/uIACgbcI8/AsD9cR8R
                                    AAIAqiPA/XEfEQAVA+7xRwS4P+4jAqBswD3+CAD3x31EAAgAEAHuj/uIAJg+4B5/BID74z4iAAQA
                                    iAD3x31EAAgAS03vnLg/7iMCYOyArzzqllkICAAB4GYgAMoCwCKLAAEgANwNBEBZAFhiEWA/BIDb
                                    gQAQAAgA+yEA3A4BIAAcOESA/RAA7ocAsIAOHALAfggA90MAWEAHDgHg5xMACAAL6IAjAPx8AgAB
                                    YAEdcASAABAACAALaIExPwJAACAALKAFxvwIAAGAABAAfj7MjwAQAAgAAeDnw/wIAAGAADDgFhjz
                                    4/74/hEABtwCY37cH98/AsCBs8CYH/fH948AcOAsMObH/fH9IwAcOAuM/XB/3A8EgANngbEf7o/7
                                    gQBw4Iy5ALAfAsD9QAA4cAgA+yEA3A8EgAOHALAfAsD9EAAW0IFDANgPAeB+CAAL6MAhAPx8AgAB
                                    YAEdcASAn08AIAAsoAOOABAAAgABYAEtMOZHAAgABIAFtMCYHwEgABAAAsDPh/kRAAIAASAA/HyY
                                    HwEgABAABtwCY37cH98/AsCAW2DMj/vj+0cAOHAWGPPj/vj+EQAOnAXG/Lg/vn8EgANngbEf7o/7
                                    gQBw4Cww9sP9cT8QAA6cBRYA9kMAuB8IAAcOAWA/BID7gQBw4BAA9kMAuB8CwAI6cC/58/DaWbQf
                                    AkAAIAAcOI9/YQjYDwEgABAADpzHvzAC7IcAEAAIAAfO418YAfZDAAgABIAD5/EXAPZDAAgABIAD
                                    JwAaIsB+CAABgABw4ASAALAfAkAAIAAcOAEgAOyHABAAAsACOnACQADYDwEgAASABXTgBIAAsB8C
                                    QAAIAAvowCEA7IcAQABYwKYDJwJyH3/74f4IAASAAycABID9EAACAAHgwImAhsfffrg/AgAB4MCJ
                                    gMLH3364PwIAAeDAHfVnIue7sh8CAAFgAQUAgeyHAHA/EAAOHALAfggA9wMB4MAhAOyHAHA/BIAF
                                    dOAQAPZDALgfAsACOnAIAPshANwPAWABHXAEgJ9PACAALKADjgDw8wkABIAFtMCYHwEgABAAFtAC
                                    Y34EgABAAAgAPx/mRwAIAASAAPDzkTI79kMAuB8CwAI64ggAASAAEAAW0BGn4fEXAALA7RAAFtAh
                                    x+MvAAQAAsACOuhMnxUBIADcDAFgAYcddYvt4bcbAsCdQAAUBwBMOPzuj/uIAHDoQAC4PwIAAeDQ
                                    gb1wfwQAAmDIgIsAPP7uj/uIABAAIADcH/cRAdAy4CIAj7/74z4iAAQA1D7+7o/7iABw9KD00Ls/
                                    7iMCwOEDe+D+uI8IgI4BFwE0P/7uj/uIAKgecBFA83F3f9xHBED9gAsBzL374z4iAEoHXARg5t0f
                                    9xEBUDzgQgCz7v64jwiA4gEXAkw/4O6P+4gAMOCCADPt/riPCAADDgLA/XEfEQAGHASAAHAfEQAG
                                    HASAAHAfBYAFBASAAHAfBYAFBASAAHAfBYAFBASAAEAAWEBAAAgABIAFBASAAEAAWEBAAAgABIAF
                                    BASAAEAACABAAAgABIAAANwfAYAAMOCA+yMAEAAGHHB/3EcEgAEH3B/3EQFgwAH3x31EABhwEACJ
                                    9+f4N8KICQABAAgAAYAAEACAABAACAABAAgAAYAAEACAABAACAABAAgAjz8CQAAAAkAAIAAEACAA
                                    PP4IAAEACAABgAAQAIAA8PgjAAQAIAA8/ggAAQACQAAIAASAgQcBIADcQQSAwQcBIADcQASA4QcB
                                    IADcPgSAJQAB0BcA7h0C4PDluYwmROy0X0AQAEUFfufCevhBAIAAOPzRXL24Hn8QACAAygLA4w8C
                                    AARA0OO5Ynk9/iAAQAAIAEAAgABIeED9RSIgAAQAAkAACAAQAAIAASAABAAIAAGAABAAAgAEgABA
                                    AOQ/oP5PgCAABAACQAAIACh6/AUAAqD0EfUXAYEAEAAIgAMWIP2/CSACIG9/BQACoOw36buWVgRA
                                    1v4KAARAyW/S/nPA4OEXAAgACwCUc/8QABYAEADuHwLAAgACwP1DAFgAQAC4fwgACwAIAPcPAeBr
                                    AAQACAAAAQACAEAAgAAAEAAgAAAEAAgAAAEAAgBAAIAAABAAIAAA3D8EgAUAcP8QABYAwP1DAFgA
                                    APcPAWABANw/BIAFAASA+4cAsACAx9/9QwBYAkAAuH0IAIsAePzdPQSAZQA8/hAZAKsjwGIAkx9+
                                    dw4BANB8fwfFDIHzIAAAeh5/t9psLA8AgwVwbgC4z+ZDAAAU/vbvPpuTWwPAkAH47Z+QWREAAH77
                                    RwAYNgC//SMADB2A3/4RAAYPIObxd4fNzbYAMHwA/sIfSgPAAAIOuACgNAAMIeB4CwBKA8AwAo62
                                    AKA4AAwk4Fi7t5QGgOEEHGk3lvIAMKiAw+yuUh4A7Fnwh4/Q94/5MB99n78AMGAW3PeP+TAfAgAD
                                    hu8f82E+BAAGDN8/5gMBgAHD94/5QABgwPD9Yz4QABgwfP+YDwQABgzfP+bD5y8AsOD4/jEfPn8B
                                    gAXH94/58PkLACw4vn/Mh89fAGDB8f1jPnz+AgALju8f8+HzFwBYcHz/mA+fvwAwYBbc9+/7x3z4
                                    /AWAAbPgvn/fP+bD578lABQFANzwZp8UAB57AAiMgq8GgIcfAIJD4NkA8PADwIAQeCYAPP4AMCQC
                                    /icAPPwAMCwE/hUAHn8AGBgBnwWAxx8AhkbARwHg8QeAwRHwtwDw+APA8AgQAAAgADz+ANAQAX8G
                                    gMcfAEoiQAAAQHEAePwBoCgCBAAACIC1/3CfL8Cnvnt73Vlz8q0AWPkPNowAAoCAGFgZAAYRQAAQ
                                    EgGrAsAQAggAgiJAAAAIAASAAQQQADTMjwAAEAAIAAMIIAAQAAYQQAAgAAwfgABgxgwJAAABgAAw
                                    fAACAAFg+AAEAALA8AEIAASA4QMQAAgAAAQAAmDvUgCsdOqtEwCMCQAPP9AUAwIAAeDxBwojQABQ
                                    HwAef6AxAgQA1QHg8QcEgABAAADURIAAQAAACAABgAAAEAACAAEAIAAEAAIAQAAIAAQAgABAAAgA
                                    AAGAAAgIABEAND7+AgABIACAwsdfACAARABQ+PgLAASAEAAKH38BgAAAcLzdYAQAgOPtBiMAABxv
                                    NxgBAOB4u8EIAAABgBkSAAACADMkAAAEAGZIAAAIAMyQAAAQAAgAwwcgABAAhg9AACAADB+AAEAA
                                    GD4AAYAAAEAAIAAAEAAIAAAEAAIAgEUBAF9/wAUAgABAAAgAAAGAABAAAAIAASAAAAQAAkAAAAgA
                                    BAAAAgABAIAAQAAAIAAQAAAIAAQAgAAAAQAgAEAAAAgAEAAAAgAEAIAAAAEAIABAAADMDQA3mC/P
                                    kAAAEAAIAMMHIAAQAIYPQAAgAAwfgABAABg+AAGAAABAACAAABAAjA0AAwggAAicHwEAIAAQAAYQ
                                    QAAgAAwggABAABhCAAHAiNlZFgAGEUAAEPL4rw4AwwggAAh4/O8IAAMJIAA4/PH/OTuP3+//5XMF
                                    gBoCAACaA0AEAEDJ4//rfwQAAHQHgAgAgILHXwAAgAAQAQDQ8Ph/FAAiAAAGP/6fBYAIAIChj78A
                                    AAAB8CYEAGD4w/9MAIgAABj0+D8TACIAAIY8/s8GgBAAgPCH/zsBIAQAIPThXxEAYgAAgh79OwLg
                                    5Dh4mBMAvF9dAeDxB0AACAAA8IYJAAAQACM/QAEAgPerLAA8/gB4wzYHwKs/QI8/AN6wQwLgFR+i
                                    hx8Ab9ihAQAAbCYAAEAAAAACAAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAAACAAAQAACAAAAABAAA
                                    IAAAAAEAAAgAAEAAAIAAAAAEAAAgAAAAAQAACAAAQAAAAAIAABAAAIAAAAAEAAAgAAAAAQAACAAA
                                    QAAAAAIAABAAAIAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAAIAABAAAAAAgAAEAAA
                                    gAAAAAQAACAAAIB3PwQYALuOPGcPce3qAAAAAElFTkSuQmCC" transform="matrix(1 0 0 1 -0.4419 -0.2326)">
                                    </image>
                                    </svg>
                                    <div class="txt ">POS</div>
                                </div>

                                <div @click="checkTablePermission('view tables','loginwaiter')" class="left_card  left2 d-flex flex-column justify-content-center align-items-center">
                                    
                                    <svg  version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
                                        viewBox="0 0 68 68" style="enable-background:new 0 0 68 68;" xml:space="preserve">
                                    <image style="overflow:visible;" width="68" height="68" xlink:href="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAYAAAD0eNT6AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJ
                                    bWFnZVJlYWR5ccllPAAAAyFpVFh0WE1MOmNvbS5hZG9iZS54bXAAAAAAADw/eHBhY2tldCBiZWdp
                                    bj0i77u/IiBpZD0iVzVNME1wQ2VoaUh6cmVTek5UY3prYzlkIj8+IDx4OnhtcG1ldGEgeG1sbnM6
                                    eD0iYWRvYmU6bnM6bWV0YS8iIHg6eG1wdGs9IkFkb2JlIFhNUCBDb3JlIDUuNS1jMDE0IDc5LjE1
                                    MTQ4MSwgMjAxMy8wMy8xMy0xMjowOToxNSAgICAgICAgIj4gPHJkZjpSREYgeG1sbnM6cmRmPSJo
                                    dHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4gPHJkZjpEZXNjcmlw
                                    dGlvbiByZGY6YWJvdXQ9IiIgeG1sbnM6eG1wPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAv
                                    IiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RS
                                    ZWY9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZVJlZiMiIHhtcDpD
                                    cmVhdG9yVG9vbD0iQWRvYmUgUGhvdG9zaG9wIENDIChXaW5kb3dzKSIgeG1wTU06SW5zdGFuY2VJ
                                    RD0ieG1wLmlpZDoyMjYyMzUzRTBENzUxMUVEQjY3MjkwN0Q0NzlFODczRiIgeG1wTU06RG9jdW1l
                                    bnRJRD0ieG1wLmRpZDoyMjYyMzUzRjBENzUxMUVEQjY3MjkwN0Q0NzlFODczRiI+IDx4bXBNTTpE
                                    ZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjIyNjIzNTNDMEQ3NTExRURCNjcy
                                    OTA3RDQ3OUU4NzNGIiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjIyNjIzNTNEMEQ3NTExRURC
                                    NjcyOTA3RDQ3OUU4NzNGIi8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBt
                                    ZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+3Zk0ZAAADGdJREFUeNrs3dtuGzkQQEFzMf//ywwWSJDA
                                    ieyR1CSb7CpggX2I5WRksQ9pXVrv/YNQLijU0cJvsDVXdeaCXXgGXu5+Qx8Ieeyb3AgAgx8ovB4I
                                    AQSAwQ8IAcjpP5fA8AesFTgBwIMZcBqAEwAMf8AaggDwwAWwliAAPGABrCkIAA9UAGsLAsADFMAa
                                    gwAAAASAMgesNSAAPCABaw4IAABAAChxwNoDobwV8BwnvA1odx0MpuL3uUGNALDQGXZQPOSj14xu
                                    zWA2vwKw4wc8xhEAWBgAj3UEQA2RR3kWBBABGdYiEAB2A4DHPggACwBgDQABAAACAAAQANzk6A+w
                                    FiAAAAABAMB9XgqIAPBgAwABAAAIAABAAAAAAgAAEAAAgAAAAAQAd0W8y5mXXe6jJ/mZAQQAACAA
                                    qLyzxH0ECAAAQABgh4n7BhAAhIp8UpdBc/bw9wRAEAAgAtwXQDaXS0CSwWPHaPADAoDE2qCh0R98
                                    L/Yb+O43EABgdwqQkecAYIeHnw0QAGChx88ECAAAQACAHR9+FkAAgIUfPwMgADAAcN8DAgAAEACU
                                    2AnaDdr9AwIAQwGxBwgARADuW0AAYFDgPgXW8VkAzBgY3tPf4AcEAEIAgx8QAFQdKGLA0AcEAAaN
                                    IDDwAQGAQQTAUF4FAAACAAAQAACAAAAABAAAIAAAAAEAAAgAAEAAZOHNZwAoyTsBigAAnAAAAAIA
                                    ABAAAIAAAAAEAAAgAAAAAQAACAAAQAAAAAIAABAAAIAAAAAEAADwrOqfBtgDbsOnCQJxi1LvLgJO
                                    AAAAAQAACAAAQAAAAAIAABAAAIAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAAIAABA
                                    AAAAw1wuAdzS3/z65hICTgAAAAEAAAgAAEAAAAACAAAQAACAAAAABAAA8C/eCAj+1ifdpjcHAgQA
                                    HDLoRQEgAMDAFwWAAAAD//1/hxgABAAcPPTFACAAwOAXA4AAgMpD/7trIQQAAYDBLwQABAAGf9Vr
                                    JQYAAYDB71QAwFsBk39wGf5CCnACgEGF0wDACQCGP+9cZ9caBAAYSIILEABgCIkvQACAwSPEgLN4
                                    EiCGzddasX+zJwmCAIByg78tuv2e9H4SASAA4Mjh35L+PXqi+0sEgACAI4b/DgOtJbpuIgAEAGw7
                                    /HceYBliwPMCQADANsP/xGHVEoSACAABAAZ/wRAQAXAI7wPAKcO/FRxMq/7N3i8ABAAsHw4VB3+G
                                    ayACQADAkqFg8K+/JiIABABMH/7kCAERAAIAw9+uP2EIiABAAGCYOQ0QAYAAYI+F365/n4ASASAA
                                    MPzt+oueBogAEAAY/oZ/4dMAQABg+KfbpTL2GjsFAAGA4W9nKgIAAQCGvwgABAB2/4a/CAAEAIY/
                                    Z0YAIAAw/A2dghHgFAAEABj+IgAQAFTd/Rv+4gwQABguFLmfnAKAAKDo7t/wFwGAAKDY8EcE+LkC
                                    AYBBgggABACn7/4NfwABgN0j7kenACAAOH33jwgABAAGBu5TsQkCgJN3/4Y/gAAAnAI4BQABgN0/
                                    AAIAu0OcAgACgL13/4gAQABgIIAIBQGAhRfRBwgADAIABABQO/6cRoEAYJKoBdfuH0AAAE4BAAGA
                                    hR/u82sAEABYaBGDgAAAAAQAdnwcy+kUCAAssIhCQABgoQdAAAAAAgDIIeJ0yK+pQAAQLGJhdfwP
                                    IAAAAAEAAAgAoCTPAwABgIUdAAHASnZUAAgAABAAALH8uggEAAAgALCjA0AAADzgiasgAACAKJdL
                                    YIdkN8YhP+N+RQVOAAAAAQAACAAAEAAAgAAAAAQAACAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAQA
                                    ACAAAIBIl0uwPZ+BDoATAABAAAAAAgAAEAAAIAAAAAEAAAgAAEAAAAACAAAQAACAAAAABAAAIAAA
                                    AAEAAAgAAEAAAAACAAAQAACAAAAABAAAIAAAQAAAAAIAABAAAIAAAAAEAAAgAAAAAQAACAAAQAAA
                                    AAIAAJjhcgnYTH/z65vvDeAEAAAEAAAgAAAAAQAACAAAQAAAAAIAABAAAIAAAAAEAAAgAAAAAQAA
                                    CAAAQAAAAAIAALjhcgnYTPO9AZwAAAACAAAQAACAAAAABAAAlOVVAMCr+htf61UNIACAIkP/0e2I
                                    ARAAwMFDXwyAAAAM/i+/pxCAwTwJEMgy/D9//+5uAAEA1By8IgAEAFB02IoAEABA0SHrVwIgAIDC
                                    O2wRAAIAKDpQRQAIAMAgBQQAUGX4ixcQAEDR4SkCQAAAYgYQAICBCQgA4OjhL2rgBT4MCIjSFg7p
                                    /uEDhEAAAFMHcHvyz9ixgwAADt3x3/k6IQALeQ4AMHP4R9/GnwQFCABg0GBswYPb7+1BAAAFdv2j
                                    b9cpAAgAQFwAAgBqitoRG9AgAAC7c6cAIAAAAAEAsPgUwBMBQQAACQYyIAAAAAEAjOQoHHjIZwFY
                                    /PnNcXee+8HPLzgBwPAHQAAAAAIAABAAAIAAAAAEAAAgAABAAAAAAgAAEAAAgAAAAAQAACAAAAAB
                                    AAAIAABAAAAA010uwZGaSwCAEwAAQAAAgAAAAAQAACAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAQA
                                    ACAAAICBfBrgmbpL8BKfogg4AQAABAAAIAAAAAEAAAgAAEAAAAACAAAQAADAdN4ICCCON5PCCQAA
                                    IAAAAAEAAAgAAEAAAAACAAAI5mWAQDX9za/3Uj8EAGlZoCB26D+6LY81BADAwUP/u+8hBNiO5wAA
                                    hn/M9+suOwIAoG54CAEEAEDhEAABAOA0AAQAgNMAEAAAIgAEAIAIAAEAIAJAAACIABAAAIAAAHAK
                                    AAIAQATAv/kwIAsLv/lAF058fPu5RgAAvDAgRwZ1n/D9uyBAAAA8PwTbhBCYHR1iAM8BAAz/J75u
                                    xMDsn/5/dmj4laEAADh+8Leg2zltEIsAAQBg178oAlZzGiAAAAz/ohHgNEAAAFA8AoSAAAAwoAtG
                                    gNMAAQBg+BcmAgQAAEVjQwQIAABAAADYkVfhFEAAACACEAAA/M+pA1vxYUAAPHsK0N78eiElALAT
                                    AYIf7zOO6e9GQH/xtq1pAgCAJ4dhmxwDEUP/mdsUAwIAwOC/+TWjhvKK2OhCQAAAGP45QmAFIfAm
                                    rwIAOHv4j7qtlcP/89/ByxMFAIDhv+A2MxABAgDA8BcBCAAAw78SESAAACgaGSJAAAAYzCIAAQBA
                                    JSJAAAAgAhAAADl58p8IEAAAiA4EAAA4BQjkswDA4gSVHmdOPAQAGPgwWfP4EABg8IPB/92fn/Ex
                                    xgIAMPhh8eCfGQLleRIgjB/8Fi8M/zy3hQAAu37YYPiPuE2PTQEAdv2wwfB3EiAAwK4fQACA4Q9V
                                    dv/R36P841UAgMUEEACA4Q9pd/8rvpcAAAx/QAAAhj+s5BRAAABgGCMAwO4fQACA4Q/wNx8GBDlF
                                    HKkKFUAAwAa7f79HBQQA2O0DjOM5AGD4AwIA+EL08b/hDwgAsPMHEABg+AMIAFgu6vjf8AcEAAAg
                                    AOB0dv+AAAAABADY/QMIAABAAAAAAgAm86l6gAAAAAQAACAAAAABAAAIAABAAAAAAgAAEAAAwDCX
                                    SwAk1Py9/b1xAgAACAAAQAAAAAIAABAAAIAAAAAEAAAIAABAAAAAAuBQ3v0KAAEAAAgAAEAA8EB3
                                    CQAQAACAAAAABMCp/BoAAAEgAgBAAGQX+V4AIgAAAeAkAAAEgAgAAAGQyoi3BO5//AcAqVwugRMB
                                    AJwAOAUAAAEAAAgApwAAIABEAAAIAABAADgFAAABIAIAQACIAAAQACIAAASACAAAAZAnAoQAAALA
                                    aQAACACnAQAgAIQAAGTl44DjQuAXH/0LgAAoHgOfiQMABIA4YBPCDTiO5wAAgAAAAAQAACAAAAAB
                                    AAAIAABgF14GCOfyslPACQAAIAAAQAAAAAIAABAAAIAAAAAEAAAgAAAAAQD81F0CQAAAAAIAnAIA
                                    CAAAQADAcpEfquMUABAAAIAAAKcAAAIAABAA4BQAQADAAREAIACgIKcAgACAoqcAIgAQAACAAACn
                                    AAACAAAQAOAUAEAAAAACAJwCAAgAAEAAgFMAQAAAAAIAcAoACABgSQQACAAoyCkAIACg6CmACAAE
                                    AAAgAKDKKQCAAAAABACcfArQPpwkAAIASoWDwQ9zlH6irQCAHKcABj8w1eUSwDaRAHj8OAGAAxYo
                                    ixcgAKBQBDjuB5b7IcAAlWVxmxUVDcAAAAAASUVORK5CYII=" transform="matrix(1 0 0 1 0.1395 0.186)">
                                    </image>
                                    </svg>
    
                                    <div class="txt ">Tables</div>
                                </div>
                                                                <div  @click="$router.push('/reports')" class="left_card left3 d-flex flex-column justify-content-center align-items-center">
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
                                    RD0ieG1wLmlpZDozREU3RUI2MzBENzUxMUVEQkU5NUU4MzBEREFDN0JDRSIgeG1wTU06RG9jdW1l
                                    bnRJRD0ieG1wLmRpZDozREU3RUI2NDBENzUxMUVEQkU5NUU4MzBEREFDN0JDRSI+IDx4bXBNTTpE
                                    ZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjNERTdFQjYxMEQ3NTExRURCRTk1
                                    RTgzMEREQUM3QkNFIiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjNERTdFQjYyMEQ3NTExRURC
                                    RTk1RTgzMEREQUM3QkNFIi8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBt
                                    ZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+mlBbpAAAFS5JREFUeNrs3dtuIzm2LVCvhv7/l9kooAud
                                    KJQzbStIrssYwHk5uzodZFAxJylZjrXWBwAwy39MAQAoAACAAgAAKAAAgAIAACgAAIACAABk9TIF
                                    ADSy68ttQgEAgP6B/6efU74QKAAACP33rqFkGVAAABD6A8uAAgCA4H/+etMXAQUAAME/8FTArwEC
                                    kC04V8MxOQEAgIY7/q+OL81pgAIAgOAfWAS8BQCA8B84dicAAAj+gacBTgAAEP4D50QBAED4D5wb
                                    BQAA4T9wjhQAAIT/wLnyIUAABH/Oedv64UAnAAAI/4Fz6AQAgK7e3UG3LjEKAABddv+x+d9bl+Zy
                                    y1sBCgAAlcM/Lv2sdXhOHx+nzwAAUDH84+Pu9+mf/vmPz60CAECl8L8d/Dev59E5VgAAqBD+2YL/
                                    1vU9NtcKAADZhWt9ngIAQObdfxSck6gw5woAABnDP/uR/+3rf3vuFQAApu2gjUUBACDZ7j8azlVk
                                    vAcKAAB2ywPHpgAAkGH3HwPmLTLdCwUAAOE/8CRAAQBAINYe849KmQIAAAMpAABs3Wna/ec8BVAA
                                    AOgQgOZAAQAg+e5f+O+Zi2/dIwUAAAZSAACouuM1JwoAABstU9DvXikAANj9D5wbBQAABlIAAPid
                                    p47/7f7PzdGX7pkCAABOAAAABQAA3uf4P+FcKQAAfMav/zW+dwoAAAykAACAAgAAj/L+f9I5UwAA
                                    wAkAAKAAAAAKAACgAAAACgAAoAAAAGm9vvDf+CpIAHACAAAoAACAAgAAKAAAgAIAACgAAIACAAAo
                                    AADU57tkks6ZAgAATgAAAAUAAKgoFAAAbvM5gIRzpQAAwEAKAAAoAACwhbcBzs1RfOU/eh0YULin
                                    AIIJJwAAKBJcnhsFAIA/cZLb8F4pAAA4BRg4JwoAAAykAADwFU++DeAUYM9cfOseKQAAVA8+c+AE
                                    AIAipwDTS8C6fW8UAAAYSAEAwClA7d2/AgCAQBw41h+VMgUAgNunAFNKwMp0LxQAAJwEDBybAgBA
                                    llOAriVgZbwHCgAAdssDx6IAAJDtFODv4KxcBHZf/9tz/xrQnuLyz6fvA4q7r3H3Ns9rbG1eHzFk
                                    TR9d+y9rFyj6gFzKwKj1EoPW9hEKANDh4bgUgfaBl/0en5qHx8avAABCgkq73Wz3+OQcPDpmHwIE
                                    OocEfef49ocET//8xwuPEwCga0hU/PCY+/retUTTcW8ZlwIAdA4JJaB3+P/p2jr8Fti29asAABN2
                                    iEpA//DvcL3Hwv8vPgMATHjo+kyAOUQBAIaGhAAzd5V2/ttPrRQAYFJICDJzViH8nQAAIPyFvwIA
                                    CAqhZp6EvwIAgPAX/goAICwEXJW5OfIhtyLBf20eFAAATof/1Z3v5F3/r14mKf9NAmgY/v/8/5ty
                                    KpMmU3wTIJAtNOLQz/INgffDf1IRSLfWFACgygNy2k5xUvh3vs9pS6bPAADVHpJ27X3D/5//uyi+
                                    plNfvxMAAOGfefdb7USgTGlRAICKD8z48FbAhPD/7N9bDdawAgCA8C9YBsq/FaUAAAj/ysEYB8bZ
                                    8nMnCgCA8O8WlE99bqD1B079FgCA8LdLHkgBABD+wl8BACgRUH4DQPijAAAg/FEAgO5hZfcv/HmA
                                    3wIAsoXWqT8GJPyFvwIA8EYQ7PgrfaeuXfibNwWg8YKOAi8oPKxA+HOUzwAACH/hrwAAIPyFvwIA
                                    cD98XLvwRwEABKgxCH8UAEBwzhyL8EcBAATmsDEJfxQAQFAOG5vwRwEABOSwMQp/FABAMA4bq/BH
                                    AQAE4rAxC38UAED4Dxu78EcBAIT/sDkQ/igAgPAfNhfCHwUAEP7D5kT4c8TLFACXw2dd/ne+MzfR
                                    cP5RANKK4T8fuu8848F/+0YJqFJgPM9wAgC03XmeKgFV5lz48ymfAQC67TwFnTlBAQCGhb/AMxco
                                    AMDQ8Bd85gAFABga/gJQ+KMAAEPDf3IQCn8UAGB0+E8MROGPAgAI/2HBKPxRAADhPywghT8KACD8
                                    hwWl8EcBAIT/sMAU/igAgPAfFpzCHwUAEP4KDCgAIPyFD6AAgPAX/sCvKvw54HcfaHH553PXpLAS
                                    /kCrAgAI/0rzFod+1lLIUABA+Av/++KL/3eniqTgMwAg/IX/2TkynygAgPAHFABA+Hff/ZtbFABA
                                    +AMKACD8gYP8FgDkDe0Q/oACAPN26qd/XUz4gwIAFAlt4Q/8iM8AwHPBL/yVvu5FEQUAaPIwF/6g
                                    AADCnwPrwO6fFHwGAIQ/z66HaLheUAAA4d9KfOz5K33uIwpAg0XuRYbwB9rxGQAQ/oACAAj/ccI1
                                    owAAAg5QAIDyu3/h32+e3FMUAEBQAAoA2P3TvTApdSgAAMMCVvijAAAMC1rhz+N8EyD83o7j/1Nf
                                    FbsEx1v3aCW6FnACAMVDJd74vzMveK0HFAAYFCYe+kqAdYACADCwBAh/FAAYGiACIN89jEY/B3wI
                                    EOAHxWxt+ndBAQAoUATeKQNCHwXgD9aDL9QbP588D2qwxuB/fAYAABQAAEABAJ6wDv1vABQAAEAB
                                    gEqnAHb/wHZ+DRDOl4BTfwwIQAGAH9rxV+HWwWsH+FfeAgAABQAAUACAv4RrBhQAAEABAKcArhVQ
                                    AAAABQCcArhGQAEAJUD4AylU+CKgGP7zybkml9cJ4AQAnAS4FkABACVA+AMKACgBwh9QAEAJEP7A
                                    bf4aIDwbyOvQzwFQAGBAERD8gAIAhYrAO2VA6AMKADQpAwAp+BAgACgAAIACAAAoAACAAgAAKAAA
                                    gAIAAKTlewDIbhW/ft8BADgBAAAUAABAAQAAFAAAQAEAABQAAEABAAAUAABAAQAAFAAAUABMAQAo
                                    AACAAgAAKAAAgAIAANT0MgU0F2/+75cpBJwAAAAKAACgAAAACgAAoAAAAAoAAKAAAAAH+R4AgLxu
                                    fw9FuAUKAAA9Q/4n16YYKAAANAl7xUABAEDgPzJehUABABD4w+dDGVAAAIS+eVIIFAAAoT99DpUB
                                    BQBA6CsDKABA9dAJ94AfzrcioAAACH2nAigAAILfqQAKAIDgVwRQAAAEvyKAAgAg+BUBFABAYKAI
                                    oAAAgh9FQAEAEPy47woAgABIIzaNM4bMHwoAIPxLBn2XwoECADA++Cu+Tx1KgQIAIPz7B/5PxqUQ
                                    KAAA44N/4qfRQxlQAAAmhr9fQVMGFACAIcEv9JUBBWBQy/dgYML6y/b6W17bygBOAAA7f8Hfpwwo
                                    AgoAQLrgF/pOBRQAgEHhL/idCrT1H1MACP9/DSDhn6MIxNA16AQAEP52/IrAxXXR9i8MKgCA4Bf8
                                    isDX1mardeItAED4U7UITFmjCgAg/B8OEeFfuwTEkLWqAADCX/CT4H62KAEKADAt/OlbBJQABQAQ
                                    /nb9TgOUAAUAmB7+OA1QAhQAYEj42/UrAdFsTSsAgPC36yfZWihXAhQAQPijBAwsAS83Pv0NXV54
                                    CH9rjcfWxzqw1kusRScAgPDHacDAjZsCAAh/lICBJUABADzIsXYGlgAFAPAAxxoaWAIUAKDiQ1v4
                                    U2k9pSwBCgBgxwYD15YCAHhAw/41lu4U4OV+A8K/hHXo3wxrbVtYp/qOAAUAEP4zwl4pUAIUAED4
                                    C/y3ri+GrL3WJUABAIS/0H/n2qP5GlxdB6cAAMJf6CsD50vA9VMABQAQ/kJfGRhYAhQAAMG/c/x+
                                    gyMp3wMA2P0/H3zLrWw3H7FxfpwAkHLRepAh/L1WnAj8/9rbvBXgBAAQ/na45mtOUVUAAA9UwW/+
                                    Eq3Z43OhAADCv8DDunkRsHYvzIXPAAAI/izz6jcGnAAAdv/pAkr4m+dWpwAKACD87frN+cASoAAA
                                    wl/4m/s5a1oBAPhD+FQP//jo8d0Ka/Aa3MqHAAE7pVo7z9j036/k9yQK3JdSZUUBAE4FgvDPPWeR
                                    fD4mloCtY1YAAHKFXaaQi2TzU6EElOEzAIDd//1wi4/879lnucZub9FcG68CAEza0WYLlKof1Lt9
                                    3cuaf5+3AIBqD9fq4+x0hH3zLYJJbwdsGasTAGBi2K1LcxHN73UMuI+31v7jY1UAgIm7f8HfZ7zW
                                    rAIA2P2nC4xw/0eXgNT3XwEAdjxEp4f/tF1/hnmYUAIeHaMCACg4dv1d5sTbAQoAYPd/PBjs+nPM
                                    z0o69nTjUwAA5cauv9tpgJMABQAYvvsX/kqAU4BP+CIgAMF/c/7s1i9RAAC7/3pj7fS3Gnb+Gd1s
                                    3xaY6k8GKwAw2zKuEmG5Dv/7p8c4qQSkGZfPAADddv9dwn/98v9uzOHpnx1F10TZ14oTALD7J8+D
                                    eyVfJ3Fgjq3LQ6cATgAApeZ++N/a6We8zii2NspSAIAKO+Ou4V8l+E9fd/cSkOI1owCAnTL3wt86
                                    yl8s294DBQCw+z+/C+1UwHaOJ4qslZKvnQkfApy+0zF+48f9ODU2u/ZCnAAAQnX/7qzbrv/kOJ0C
                                    bBqPAgBkejB3HNfEU5hlrTkBAJgcNMu9cW8UAMAuWQCaA3a9lr491woAIFyeLzWCb89cOAVwAgAg
                                    /JUAFACgalh2C1nh756VeU0pAIBCI/yrha1TgAfm118DBCbvJDuEfxS75qe+MOjJvxw48kuMFACA
                                    WuEfm/6ddXjO7OIv8xYAcCN8jOVn1xuF/333MNlYFADAbjv39ZwO5lM/b1lbd8ehAAATPRFw68A1
                                    xuU52v3zV5J7OZICANCzoHS8FhQAYGAQZDqiXRvnOIbd+wn3NeVrrMJvAUxvn8Zv/N0estXndA1d
                                    67Fx/O/+VkBY404AABRd1zrdl8qQAgAeBpPGkHH3XzFQI+E9dlrmBAAQUubVtZtXBQAg585QgA7e
                                    fTsBALBjNafusQIAMGRX6CtsrTkFAGBYIHQMzEg61ygAwHCOhlFaFQDwEBCeikjjsVmvTgAA0pQo
                                    zHm6EqMAAILAztQYB5YQBQAABlIAALtSO2PzrQAA8Avv/5t7BQAA6OOlxQGAEwAAnhXGjAIAACgA
                                    AIACAAAoAACAAgAAKAAAgAIAACgAAIACAAAoAACgAAAACgAAoAAAAAoAAN+0jJmMXl/4b/xZR/Ag
                                    BpwAAAAKAEBfTkDNvQIAUNRyDeYbBQAAUACA5DodA0/YlS5rTwEAPNQFAeY88WtOAQAPUpSpTmPz
                                    /r8CACAUUP4VAICND9PhZWQlnWsUAED4tg1MY7HmFACAQkG1zKk5VQAAD3q7Qszx0deaAgCgWCmF
                                    TgAAu6rWY1gJ57JikK6E93h5vSgAAALVtSr9CgBA+lOAv69rJZ+3XdeXZfc/igIAVHnIZjqajcbz
                                    fPqaptzXdPdeAQBQtuyunQAATfn1qudDLQ5c47o8R6vAulRQFABAkWl5PaeLwKmfF9bW3XEoAMDU
                                    3dYqeL2r8L/vHiYby8vzDODtHdfpHfoTO9d1ec6E/2UKAAiqyeNYD4XRzbldBe+fa0rAWwDA9J2X
                                    b5CrF7TW4APzqwAACoid5PS5Gfl2ggIAVAr+tfHfVgJqhP8quL4UAKDNg7jjr6UpAXPD/2YRuFY6
                                    FAAg+65f8JmDW2tvdZ5rBQDw8N1XOCaXgEh+byaUUAUAKPNgzLDrUgKE/6l1eXVcCgB4OE/e8Z8s
                                    ATFkbXUL/8zr9K3XtAIAdAtb5cvYrFkFAEj8IMz+Iatd19btNGDneLKvj1V5bAoAzHQzgCp9uno1
                                    vQcVxlBpjZT8uwoKAHDqQV31i1Z2l4CKRWD3dVddJ6vS+BQAoHqIdrj+KkXgxHVaK6du5lr+oiII
                                    5sfCodvD/Ctj7B4kE8dc5TXx1r3x54ABD/LvjetUIMbF+Qxr5tExpTzdUQBgtqf/jv2EI8WTJeCz
                                    QO72ZUVrwJp5ep7f/rcUAKDbQ/zEzvlGCcgU2FXWTSRbn6mKjg8BAp2cfr/ah6jyzl80Lk0KAGA3
                                    +csY4tLYlIA6cxYfvn9BAQDalJf4wn+jBMwK/3hg3fR/8fg1QKBgiEXi8Tlqrjf/3de+EwCgza4/
                                    czDbVdUrXyNLmxMAoEp4RcExhvVkfWRdT04AgAo7/lS/P+00oHXRGvP5AAUAyLpj3fkg9uuCfcYb
                                    BdefAgBwMaBPP9y7F4Eb4+u4To5dh88AAJ89zLsGf5axZgoXczfwdeGrgIEpO/7f/exbD/bUfywm
                                    afDfnK9IMn4nAED5h3wMG2/lUwHz0+w14gQA8CC/fxLwWaj4K33WjBMAoE0AxMAxV5i/qeMe+1px
                                    AgBQa1e3vjGOCsHeIfxLUgCAymG4O3Aqj13wG/tv+R4AQDAJIHM/sGwpAMCNB3G1EqAImO+Ta/nI
                                    +BUAQAlwGmCOh4X/X3wGAOD7D2e/PqVclecEAHAKILDM5bDdvwIAKAHvzYUiMHP+WpwAKQCAB6oi
                                    YL7ur9Xjc6IAAFkeVKvBvCgCveenTfgrAECpB5agMx9eSwoA0FOnT9dPD75u42/3mx9+DRB45wG/
                                    46G4mgVHdA6RLLvZouF/db4UAEAJUAaE/rDwVwAAJUAZEPrnwz8FBQDI/gCeEDaRPHhi6NprPZ8K
                                    AJD5FGBSCfhTQKyLP1v4N5xfBQBQAuqWAoT/j/k1QKDKA84f4EH4KwCAEgDWlgIAeFBD3jWV8u0b
                                    BQCo+MBbigBF1lHaz24oAEDlB58SQOa1k/qDmwoAoAQg/IeFvwIAKAEI/4HhrwAA3UqAIsDt9VHm
                                    +xoUAKBTCXAawM01UerLmhQAQAlA+A8LfwUA6F4CFIHZwS/8FQBgaAlwGmDXL/wVAGB4CVAE7PqF
                                    vwIADCwBTgPs+oW/AgAMLwGKgF3/6PBXAICpJUAREPyjw18BAKaXgA8loGz4T1qjCgCgBDgNsOsX
                                    /s94WU9A0hJw40G/uj7s7fgFvxMAwGmAEwE7/uHhrwAASoAiIPgHhv9fvAUAVCgBt8NgTQqGBHM8
                                    vXgqAAD/eCBnCAmfExD8CgDAwNMApwK9Qn/sPVQAAKcBTgUE/0AKAOA0wKnAtNB3jxQAwGnAseCb
                                    Ejar2NpRAACcBigEjQNf8CsAgNMAhWBQ4At+BQBwGlAyWP2RJOGvAAA0PQ3YEcSd5kDwKwAAQnDg
                                    Dl7wKwAAigCCXwEAUAQQ/D/irwECUwNDaAh/JwAATgQQ+goAgCKA4FcAABQBBL8CADArcJQBoa8A
                                    ADgVQPArAABOBRD6CgCAMoDQVwAAlAGEvgIAMDDglvlAAQAQgGvYeFEAAPgkIFejsaAAAPBAkK7E
                                    14YCAIAAphp/DRAAFAAAQAEAABQAAEABAAAUAABAAQAA0vqvAAMA05keYMYEmm0AAAAASUVORK5C
                                    YII=" transform="matrix(1 0 0 1 -0.4419 0.3488)">
                                    </image>
                                    </svg>
    
                                    <div class="txt ">Reports</div>
                                </div>
                            </div>
                        </div>
                        <div class="homerow  d-flex flex-column">
                            <div class="txthead d-flex flex-row">
                                Restaurant
                            </div>
                            <div class="second-row d-flex flex-row flex-wrap">
                                <div @click="checkTablePermission('view branches', 'branches')" class="left_card left1 d-flex flex-column justify-content-center align-items-center">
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
                                    RD0ieG1wLmlpZDpDNUI0MzFENzBEN0IxMUVEQTM1NEE3RUJGQTg1OTg1NSIgeG1wTU06RG9jdW1l
                                    bnRJRD0ieG1wLmRpZDpDNUI0MzFEODBEN0IxMUVEQTM1NEE3RUJGQTg1OTg1NSI+IDx4bXBNTTpE
                                    ZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOkM1QjQzMUQ1MEQ3QjExRURBMzU0
                                    QTdFQkZBODU5ODU1IiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOkM1QjQzMUQ2MEQ3QjExRURB
                                    MzU0QTdFQkZBODU5ODU1Ii8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBt
                                    ZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+AlrndwAAEIZJREFUeNrs3dlyJDcOBVCRUf//y3S0He5w
                                    y5JqSy4AznmYh7FaSiQX3GRJVW2M8cHl3FSA6zS34Ho3t0DjBwi0twoDAoDGD1B4vxUEBACNH0AQ
                                    4FndLdD8AezFAgAmHIA9WQDARAOwNwsAmGAA9mgBwMQCwF4tAJhQANizBQATCQAEAADw8CYAmEAA
                                    IAAAgIc4AQAAmMlnAexJjt67GmDNnjvsuQLATiYfwHP7pOP7ybwEoPkD2DsFAC5OniYwgD1UADBx
                                    Adiwl3o5QQAAAAQAT/8A9lQBAAAQAAAAAQAAEAAAAAEAABAAAAABAAAQAAAAAQAAEAAAAAEAABAA
                                    AAABAAB4xc0tmMJnTwNf2f2pdvYmBACAjQ24bfq58JuXAAByP4lr/ggAAMVCgOaPAABQLARo/ggA
                                    AIAAAAACgFsAsJWjegQAAEAAAKiguQUIAACAAAAACAAA2bSg3xsBAICiAQMBAICDm7MQgAAAcEjj
                                    bxt+JvzBxwFbbIB9KQJvmOQEAAAQAAAAAQAAEAAAAAEAABAAAEAAAAAEAABAAAAABAAAQAAAAAQA
                                    AEAAAAAEAABAAAAABAAAQAAAAAQAAEAAAAAEAABAAAAABAAAQAAAgLpubsEUwy0AQADQrAE4b69v
                                    AoBJAIB+UCoQ3AoPNAB81SdKBIFbkcEEAEHgP3qBAQSAV/tI2l5ySzpgAOBEoMgJQOqkBoAHTAHA
                                    Uz8AHjbLBwDNHwC9p1gA0PwB0IMKBQCv9wMgBBQLABo/APpS0RMAABACCgUAT/8A6FHFAoDmD4Be
                                    dZGbG/qjFuC6W5B73gLNkxZwfrvmXPMjyvqLsMft6B/jI8C7BkYIAKsGL9JbPLZg99y9zXfN7SPe
                                    qVyka776Wmc1pBbgybdt6inHh4BKHwecIRk39xbK7U2j+PVe3UgjhJYlTv8dgDF5snoyXXvP3WOM
                                    cc79NOo9nt0Hjt5Pe8HJuqLxVz5C33XNfkmUrHPN+p9/z2f2hWP3pmrvA+CXd2xYYO9yzfaugwOA
                                    1889RQPx13gLeO0twX0PGwAiN/8R8JoFrYLJ39O063bdQkC32F2zpxow59z3evtwTz64zYaw9PoF
                                    Fzi/KY2g153hYeyoPnFSAPDLc5qoJxq1I7ycNm/ShoBuotnIbMShQ1dz3wRte5b5EjkAeBKwoQL2
                                    CQGsWACIfvQvvFhImHs4BQg3f7K9BCAZ28SAs9e+ffoQvegEdP0WRcoFjXkrxLj+CAHAb/1bzIDw
                                    Vf3at4WAXQEgQ/PP8PQf/W//ncBQ+QmuWUPbakjx0JbhdwCa6wew9wkx5wcAiVMNgL3AKcDmGnrw
                                    QfL07/o9gWAOu37XH+QEIPqNHyYOgFOA6DV0g2OhqAGsJ0/Rx1z/srHoQSeXp/98k17jcA+wFqPO
                                    p5Bj0E12G5VNUw3mAsagXpDpWQox0ZeOh8WKuZBvHEaSuZTlFGB6HbMDgKN/jAfmJILYgbob6+kf
                                    wClAvfHoiSeSOgSxzDVgTpjXNcZhWg+aFQC84Y/FCVD1FCDEft8LTYbqT/9OZMDctO+pY2oAsEHn
                                    ffp3igHWqDr21HB5b+2HX6CnfwD7X9Rajg4BJ78EIMmeNWmMB56e1aGORHVcGQAkRgDs6UFq6Yfe
                                    XMnPxBfMMEfVohdMHJte4EZpMhYhWLMMY3J9ANAwLUBjYt1kuRfWrXVbZt30wxaup3/1EG9TtEFr
                                    MurZs1bequeklwAybSJqsRGhaVq7ajm6lp5gkp+2aDVMwN6onuPr6YfcQEeIkipgDatlYU/uBjXl
                                    0z/GBnOFs08Bts+zHvTGZZsIagLsKcLZ0jHqmyeBIx31CDTYjO1NO+rJeArwVE29+KTUWAAoGdCe
                                    CQCapadl44M5U1fGU43SLwH3TTfJ07/ND7CmmTM+D/W3biJ6+vfUAeauU4B6vaSbxHhSAGtbWKtX
                                    U198Uzz9Y4wEUPcEe/CaesarASBr88+60dhAbXquSU32mvh1LZt33UJSkw0PhEc11QtsXcLDeIE5
                                    TOpTgPFoAPC6f7yabDJA5T1Hn3lBLzQomqQFBOaQdVG1V4x7AUCT9PQP4BQgZ01/jFkbY2gkAFDs
                                    Iba7FwBQxvgcADz9A0ChENA1fwCoFwK8BAAABQkAACAAAAACAAAgAAAAAgAAIAAAAAIAACAAAAAC
                                    AAAgAAAAAgAAMNXtgu/RDq5vqE1talOf2tRmzTkBAAAEAAAQAAAAAQAAEAAAAAEAABAAAAABAAAQ
                                    AAAAAQAAEAAAAAEAABAAAAABAAAQAAAAAQAAEAAAAAEAABAAAEAAAAAEAABAAAAABAAAQAAAAJYb
                                    AgAAIABckYzAvLbmQAAATRJzCmMvAJBiQtrQAPuJEwBMavdcbRh/91wAiH+DDTo2tZjXZO1izS26
                                    JicAtSeip22wTtwnJwAG3qR2rwPV5l6pDfPo7QDQ3JjStblfuM9qc7/q1dZ6spszDLzFVag2a858
                                    wJp76wSAGAM/1KY2a868VJs1d3UAaAluvCeGmPdvmBvWnDWnNnNj6c9us04ARuIBGcknm0VrXqrN
                                    OjB2RWrrJpnaNi4gY6c2tWla5uWmn9XGGDN/SEs4oVfVpza1WXPGTm3W3LS+PDsAzLpBJx3RtYQT
                                    ukJt5qXa7Cdqqzgvvw0As29oSzbgalOb2tSnNrVFqe2P6/sqAKy4uS3JYKvN2KlNbdacsYtQ2/+u
                                    Z1cAuHdh6d5xSW3ha8tWn9qsObXVmpcPB4CMNx8AKvryNKI/+w8AgNjN/14AAACSuhcAnALETXxN
                                    bbnSutrMS7Vx5ZrrxRdt9gHXTGLWpDZz0X7C9HnZTfBUtbVi9alNbWqzn/DiOPWrv6EQcGQNLUFt
                                    reDYqS1ubS1pbRX2yzK1dTctxaJticeuJZ+XTW3mpdrs8zuCzU/vA3DPSHzDvNuU2k58AhlqMy/V
                                    dlltmd/8asoJQKXTgKxJtiUegxZo7DLPS2vOmrOnB6jtnROALEmqBaztqsmsNrWpT21Va4t+AvD2
                                    uF0VACLfzBaovlkpVm0x61Obeam212vL/OC6PABEvakRXvNadXylNrWpT21VaosYAC4duxkBYOUN
                                    bhf8jHbw5N71upXaYta2as19GDu1Jajtqt4Rds3NDgAzJkGbNIgn1naKzPWpTW1qq1nfjN4RauxW
                                    BoBnBqJtHsRTaotgFKktW31qs+aqj93q3nHcvDwlAEQaRADyhY1yvcPHAQNAQQIAAAgAAIAAAAAI
                                    AACAAAAACAAAgAAAAAgAAIAAAAAIAACAAAAACAAAgAAAAAgAAIAAAAAIAACAAAAACAAAIAAAAAIA
                                    ACAAAAACAAAgAAAAAgAAIAAAAAIAACAAAAACAAAgAAAAAgAAIAAAAAIAACAAAAACAAAgAACAAAAA
                                    CAAAgAAAAAgAAIAAAAAIAACAAAAACAAAgAAAAAgAAIAAAAAIAACAAAAAvObmFhxpuAVHam4BIACg
                                    6dcdI0EACM9LAJo/r42XMQMEADQSwQ1AAEDzMI4AAgCahvEEEADQLIwrgAAAQgCAAKBBYIwBBACN
                                    AQAEAABAAIBDOe0BBAA0BAAEAABAAAAABADIw8s+wNF8HHAMPn5WAwdwAgBCF4AAAAAIAACAAAAA
                                    CAAAgAAAAAIAACAAAAACAAAgAAAAAgAAIAAAAAIAACAAAAACAAAgAAAAAgAAIAAAAAIAACAAAAAC
                                    AAAgAAAAAgAACAAAgAAAAAgAAIAAAAAIAACAAAAACAAAgAAAAAgAAIAAAAAIAACAAAAACAAAgAAA
                                    AAgAAIAAAEs1twAQAAAAAQA8xQMIACA4AAgAELqZa/6AAACJQkB78OsAQri5BeDp/hvDPYCta27q
                                    ehMAgEca/+f/JghA8PXmJQDg0c3ola8Drllvl685AQB4takLAbBuvTkBAI7ajIQACBoaBAAAKPb0
                                    LwAAQNHwIAAAQEECAOB1fBAAAAABAAAQAACAHLwVMEAuPsMBAQCgeOP//N8EAX7zEgBA7ub/+ev8
                                    1QcCAECh5g8CAEDx5i80IAAAgAAAQPanf6cA/M1fAQDUafo/fT9/ISAAAC9uvjZQojT+n36GeVyE
                                    lwDgsY1xPPh1sGPuRf+ZO5QPOgIAXNvUhQAiPfULAgIAkGjjxlO/+YwAADY+zDlr4Rtt8b8TAAAI
                                    12QFYicAgM2SovMl47xuT35tml8eFAAANFUh4H5jT/dXA94HAEAzfeW6M/4ZXak/DXQCAKD5Owko
                                    SAAA0DyFAAEAAIQAAQAADZOU/BIgQK7m3zb83Ky/FCgAAHC0Z/6EbVYYEAIEAAAWPYW3N/6NlyKK
                                    8zsAADmf+mf/+1UhBwEAwNP/xc3bkX1hXgIg86Zqc8OT/2Pfb1y8Lq09JwAwrfGPB78OMj39z2qs
                                    GrYAAOk2UyEAT/5CAAIAQgOEnHurmnOz5gQA0MgBBAAANmnJfx4CAEzl9ABzbm0IsOYEAAA8jSMA
                                    AAACAHiSgiPnrDUjAADAS/wewMG8FTCgiahbHf8odeohAPARbHEOi1oDhAVzLv2+4SUAIoYAzT//
                                    Jqz5I4AKAPByU9f8bbpgPn7DSwBkCQE+ghSYFQJS7i1OAKh2KoCnLUAAAICa4VQAAGyw4AQAABAA
                                    AAABAAAQAAAAAQAAEAAAAAEAABAAAICNfBYAkIG3guYebzblBAAAEAAAQAAACMnxLggAACAgCgBA
                                    BFf8Ep9NHvNCAABs9oAAAAgBVJwHV82FlH9m6n0AgOwhwHsECH8IAMDB2qQNXFOAL3gJAAB+DqYC
                                    AIDNFgQAABBIBQAAmy4IAAAgiAoAADZfzD8BAMAmDAIAgBCAOScAAAgBmGsCAGBjdguYPL/KzTEB
                                    ABACMK8K6gYP8KSG5l+PDwMCIm/cPugHjb94AHj1U8RMAsizkQsD2O+dAJgMYE0LBuYAVQLAM6cA
                                    JgloCtEN94V39IQLvZn0AFDnBECTB4CiJwAAgAAAAAgAAIAAAAACAAAgAAAAAgAAIAAAAAIAACAA
                                    AAACAAAgAAAAu93cAuBNI/C1++Aw804AACjcRAQBjb8cLwEAaCrGSQAA0FwwPgIAgCaDcREAADQb
                                    jEcOt2KTxi/6AI/uH/YLBIBEadFv/AJ4+ucj30sAw6QCgFoBYEz+esDTJ+6/AJBkophgAAgAAIAA
                                    AAAIAMdyjA8ATgAAgHt8GiDwrpPfV8MJoXlpXjoBAAAEAAAQAAAAAQAAEAAAAAEAABAAAAABAAAQ
                                    AAAAAQAAEAAAgB18FsC1RrDvy/r50NwWQADQ+Kk9V4QBYBsvAby/mWv+CI6AAGDzBvMIEABs2mA+
                                    AQKAzRrMK0AAAIQAQACwQQOAAABCJoAAAAAIAJ7MAEAAAAAEAABAAAAABAAAEAAAgGp8HPA6Pvq1
                                    Dn8xAggAAAJhmoeDTLWU5yUAgH0N89GviVSLEzABAEDzn/C1p9cSKdQIAABsbZgnN03NXAAAAMFB
                                    AADg6sanaSIAAAACAADrOZEQAAAAAQCAnU/dnswRAAAEhCnfR8gQAAA4pMmPoD+HA7UxhgQIAEn7
                                    /Hf/4abhA0Ba47tA0DV/AKgXCLrmDwD1QkDX/AGgHn8FAAAFTwEEAABwAgAACAAAgAAAAAgAAIAA
                                    AAAIAADAqdqvANDcBwCoeQIgBABAkaf/X/9z+/x/fHhrYABI2/j/9ZcAAwBiF1bCb8rorgAAAABJ
                                    RU5ErkJggg==" transform="matrix(1 0 0 1 0.1395 0.3488)">
                                    </image>
                                    </svg>
    
                                    <div class="txt ">Branches</div>
                                </div>
                                <div class="left_card left2 d-flex flex-column justify-content-center align-items-center" style="cursor: pointer;"
                                @click="checkTablePermission('view categories', 'categories')">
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
                                    RD0ieG1wLmlpZDpCQkM3RTQ4MDBEN0IxMUVEODk2N0U2RUY1NEQ0REY5NCIgeG1wTU06RG9jdW1l
                                    bnRJRD0ieG1wLmRpZDpCQkM3RTQ4MTBEN0IxMUVEODk2N0U2RUY1NEQ0REY5NCI+IDx4bXBNTTpE
                                    ZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOkJCQzdFNDdFMEQ3QjExRUQ4OTY3
                                    RTZFRjU0RDRERjk0IiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOkJCQzdFNDdGMEQ3QjExRUQ4
                                    OTY3RTZFRjU0RDRERjk0Ii8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBt
                                    ZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+9/KGCAAAC/BJREFUeNrs3etu29YWhdHsgu//yqsoELRO
                                    UsuWxE2uyxjA+ZfT0DTF+Yky4hURPwBI69Wb9HLqeORwCgBaDP6j/44YQAAANBz77/w9IgABANB8
                                    8B/93UIAAQDQePCFAAIAYPDgPzpWESAAAGg++CIAAQAwdPBFAAIAYOjgiwAEAMDQwQcBABh7PAUQ
                                    AAAGXwQgAAAMPggAAIPvKQACAMDggwAAMPieAiAAAAw+CAAAgw8CADD2vGBdeE59DCAAAAx+wsH/
                                    vz/rPCMAAIPfeOxFAAIAMPiDB/+K76uPAQQAgMEvMPieAiAAAIPvHT4IAMDgTxl8TwEQAICx9w4f
                                    BABg8A0+CAAw+Bh8BABg8I09CADA4Bt8EACAwTf4IAAAg2/wQQAABt/ggwAAjL3BBwEAGHyDDwIA
                                    DD7GHgQAGHyDDwgAMPgGHxAAYPANPiAAwOAbfEAAgLE3+IAAAINv8AEBAAbf4AMCAIOPsQcEAAYf
                                    gw8CAAy+wQcEABh8gw8IADD4Bh8QAGDsDT4gAMDgG3xAAIDBN/iAAMDgY+wBAYDBx+ADAgCDb/AB
                                    BAAG3+ADCAAMvsEHEAAYe4MPIAAw+AYfQABg8I09gAAw+DiHcOJrQRQLAAwV4F4jCgQARh9wLxID
                                    AgDDD4y+PwkBAYDhB4QAWf3lFBh/APcuAYAXEMCZ9zD3MQGAFw3gzQwCAC8UwL0NAQCACEAAeHEA
                                    gAAw/gDudQgALwgA9zwEAAAgAJQwgHsfAgAAEAAKGMA9EAEAABP5bYC9+W1cgHfpCIAhLyqjD+y6
                                    p+y4b4X7lgDA8AM17jOeCjTgZwCMP4B7jgAAAAQAShzAvUcAAAACgNf5ARoA90QBwMs8ggPcgxAA
                                    AIAAAAAEAAAgAABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAAIAABAAAAAdzicAmCzj7/q1W+PAwEA
                                    p4/L75bjuOU4osB5AgHgFNBw+D/+meU4/vgz68ZjePb/LwpAAMBLQ7Nz9Coex1VBsutrEwRwEj8E
                                    SOfxz3gc4Tje/nsi0XUAAgCSj38kOQ7fFzEAAgCGDNWu44gm5+PMGAAEADA08oQACAC8e0cIAAIA
                                    +oSIcRMCIAAABBMIAABPA0AAAHgaAAIAQASAAABEAAgAgHkRIAQQAACeBoAAABABIAAARAAIAABA
                                    AAC8af38n6cAcIHDKQAShsDdgxxJYgQ8AQA8GfAkAAQAIAREAAgAQAgAAgAQAp4CgAAA2oeACAAB
                                    AHgaAAgAwNMATwFAAAAiABAAgAjwFAABACACQAAAiABPARAAAIAAAPAUAAQAwLAIAAEAMJCnAAgA
                                    AE8BQAAAAAIAoO1TAB8DIAAAhkYACACAgTwFQAAAeAoAAgAAEAAAbfkYAAEAUISPARAAAIAAAAAE
                                    AEBbPgZAAADwFj8IiAAAAAQAQGY+BkAAAAACANjH58WAAADDi+sLBAAAIAAgzbu0aHoc+EFABACQ
                                    fHSNPyAA4KIhjQHHAQgAGBUB8Y0/M+U4gEEOpwB+Gdd149hmOQ7AEwAYHQOOAxAAAIAAAAAEAEB5
                                    Z/1bAD6+QQAAAAIAABAAAIAAAAAEAAAgAAAAAQAACADIxe+WBwQADB1/EQAIABgy/MuTAEAAwLx3
                                    /d8NA4DbHU4BbBn+z/6sfyceEABw02jHm///s6JBDAACAG5+5x4nD/27MRFPHi+AAIAb3tl3Px6g
                                    GT8EyDTeOQMIAAAQAACAAIBUfCb+Hx9jAAIADCiAAADxAiAAwJACCAAQLR/5uQoQAFDC2YNV6SmA
                                    JxaAAIBhw2r8AQEABvYUHv+DAADDlTQCwrt/YBe/DAj+jICV5DgAPAGAC54CZHjnHQ3OH+AJAHgi
                                    4F0/4AkA1HwXG5v/29H0vAECANo8Daj8rt/4AwIATwEKDDaAAIBmEeDdPyAAAOMPCAAwcM4NIACg
                                    3dD5WQJAAIB3u84HIADA6DkPgAAA4+frBwQAGMGvvmbjDwgARMCgQTT8gACAQePoXT8gAGBYBBh+
                                    QAAAAAIAABAAAIAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAQAAJDT4RQAQ4RTAAIAMPgwmo8AAOMP
                                    AgDA+IMAADD+IAAAjP+Xlm8FAgAAEAAAgAAA6MbjfwQAACAAALz7BwEAYPxBAAAAAgDAu3/Yyy8D
                                    AjD8eAIAgPHHEwAADD8CAMDwgwAAMPZQlJ8BAAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAAB
                                    AAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAACAAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAAAC
                                    AAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAAACAAAEAAAgAAAAAQAACAAAQAAAAAIAABAAAIAAAAAE
                                    AAAgAAAAAQAACAAAQAAAAAIAABAAAIAAAAAEAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAAI
                                    AABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAAIAAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAAACAAAQ
                                    AACAAAAABAAAIAAAAAEAAAgAAEAAAAACAAAQAACAAAAAAQAACAAAQAAAAAIAABAAAIAAAAAEAAAg
                                    AAAAAQAACAAAQAAAAAIAABAAAIAAAAAEAAAgAOAM4RT4noAAAAAEACS2nAJcIyAA4B1x8f/POXVO
                                    QQDAsIFzjgABAMnGKp74s5x7rsJ5BQEAmQdrx0hl+qx6NTmnMMrhFDDM2jQeBqn+OfUDgHgCAAAI
                                    ACCX5ZgAAQDGCtcECAAwVI4NEABgrHAtgAAAQ+UYAQGAQcU1AAIADIDjdE5BAIAIcHzOKQgAwFAZ
                                    WRAA0HFoV8JjEjD9v88gAMBgtXz37JyCAACDNXSonFMQAGCwHvydq/k5XUO+l5CeXwcMXw9HXPT3
                                    OK/OKwgAGDBYy3l1XkEAQJ3B+vHGcBmnx+fEOQUBAOWCAOcUyvBDgAAgAAAAAQAACAAAQAAAAAIA
                                    ABAAAIAAAAAEAAAgAAAAAQAACAAAQAAAAAIAABAAAIAAAAAEAAAgAABAAAAAAgAAEAAAgAAAAAQA
                                    ACAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAAIAABAAACAAAAABAAAIAAAAAEAAAgA
                                    AEAAAAACAAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAAACAAD4zOEUkFg4BWOtRtfY8u1EAIDh57lr
                                    YDW4zq74WuBpPgLA+DPxegjXNgIAjD+zrotwjYMAAMQECABwY8b14WtBAAAAAgDAO28QAACAAAAA
                                    BABANv4hHhAAACAAALx7BwEAbvC4zlzrCABwY8R14WtBAIAbJMWvh+XaBgGACGDmdbAuvs5c06Rz
                                    OAUUuPn7F9wMfsXrzOgjAMCNFNcZ5OIjAAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAAACAAAQAACA
                                    AAAABAAAIAAAAAEAAAgAAOBLh1NAYpHgGFahr3cN+r5UspwCBADUG5i44CYeJ/531qDvTbXrWQiQ
                                    io8AMP73Hlds+O/FpuM0/uIJAQAjb5Ax7OtFBCAAgGJDEIWOFRAAGETHiWsdBABw99AYKxAAAIAA
                                    ALyrBgQAACAAgM/5B2EAAQCkDg2xAgIAABAAkO/daqXj9M7atQ4CAIrcGNfQc2mwnEsEALhxFxiD
                                    SscKCAD4d2hWwmOq8vWuoufBdQ0XO5wCCrzjjpv//iv/vkh+rHd/X6pewyAAwI20zddq4KAwHwEA
                                    gAAAAAQAACAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAAIAABAAAAAAgAAEAAAgAAo
                                    L5wCwD0IAQAACIDEllMA4J4oAAAAAcBTfAYHuPcgALwQAdxzEABekADuNQgAL0wA9xj+cTgFt1mb
                                    XkxeoEC1eyGeAAAAAgAAEAANefQFuAciAAAAAaCAAdz7EAAAgABQwgDueQgALwgA9zoEgBcGgHsc
                                    AsALBMC9DQHghQLgniYA8IIBcC8TAHjhALiHCQC8gADcu/rx64BrvZD8ql/A8CMAhACA4UcATH2h
                                    iQHA6PO0vwUYACJpbsvSmbUZAAAAAElFTkSuQmCC" transform="matrix(1 0 0 1 -0.4419 -0.814)">
                                    </image>
                                    </svg>
                                    <div class="txt ">Menu</div>
                                </div>
                                <div class="left_card left3 d-flex flex-column justify-content-center align-items-center" style="cursor: pointer;"
                                @click="checkTablePermission('view users', 'users')">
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
                                    RD0ieG1wLmlpZDpDQ0FDQjUzNjBEN0IxMUVEQjg4OUNGMzBFNzREQkUwOCIgeG1wTU06RG9jdW1l
                                    bnRJRD0ieG1wLmRpZDpDQ0FDQjUzNzBEN0IxMUVEQjg4OUNGMzBFNzREQkUwOCI+IDx4bXBNTTpE
                                    ZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOkNDQUNCNTM0MEQ3QjExRURCODg5
                                    Q0YzMEU3NERCRTA4IiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOkNDQUNCNTM1MEQ3QjExRURC
                                    ODg5Q0YzMEU3NERCRTA4Ii8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBt
                                    ZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+bxpvdgAAEHRJREFUeNrs3dFu3EazhVGR0Pu/cufCCCLE
                                    hmRpSHZV7bWA/+6cJB4Wu7/uke1jrfUGAGQ5fQQAIAAAAAEAAAgAAEAAAAACAAAQAACAAAAABAAA
                                    IAAAAAEAAAgAAEAAAAACAAAQAACAAAAABAAAIAAAQAAAAAIAABAAAIAAAAAEAAAgAAAAAQAACAAA
                                    QAAAAAIAABAAAIAAAAAEAAAgAAAAAQAACAAAQAAAgAAAAAQAACAAAAABAAAIAABAAAAAAgAAEAAA
                                    wG7vPgKCrQv/WYePExAAMG+Df/XfJRAAAQCNN/qr/xuFASAAYNCG/9NfiyAABAAM3PAFASAAwKb/
                                    rc9BDAACAJu+GAAQANj0Uz83IQAIAGz6bgUABAA2frcCAAIAG79bAQABgI3frQAgAMDGLwQAAQA2
                                    fiEAjOavA+aqTcXmL9YAAYCNBOEGVOYrAGz8+FoA3ACAU6MQAAQA2CAEHjCSrwCw8fPZM/e1ALgB
                                    wOaP5w8IACz+mAOgLV8BYMHnOzPhKwEQANj8Rzp8Pl/++kUACABs/KM29yv/GWv4rIgAEADY/Edu
                                    9Hf9N6xhMyMEQABg84/e8H/y37qGzI8IAAGAzd+m/8KvYTWeIxEAAgCbv00/8HZABIAAwOZv07/w
                                    172azZUIAAGAzd/GH3grIAKgCX8SoM2/4oZnA+n92fiDpMANABZkp/0bP69VfOY8V3ADAE77gZ+f
                                    mwAQAFiEnfpDQ0AEgADA4uvUH/rZigAQAAQvujb+Zz9r8wgIAJu/DcltgLkEBIDN36lfCJhPEAA+
                                    Apu/U39MCJhTQADY/J36RYB5BQGAzd+pPykCPCdAAGDz97zcAoAAwOnfiVIEiAAQANj8nfojIuAI
                                    n2OI5C8Dsvnb/Pn3edqIe77D3kUEADZ/2kZA2t8euB74Z3lPEQAWD5s/IiDw3V3eXT7jZwAsIDZ/
                                    Kj3n5d299d//8X8IACwgNn8879D1RAwIALAZUOa5T9yQVoP/PiEgALCA2Pzx/EODxq2AAACLP1vn
                                    wAbkVgABwKaX0OaPCEAICABs/mAurEVCQABgkQe3AEIAAcCYxc/mT8UZsdkIAQQAEBoBCAEEgNO/
                                    RZ3ACLDBWLMQAF4kmz/gNgABgM0ftwC4DUAAAALSZ+Q2AAGgnC1MzJqj5TOypiEAsCABIgAB4CUB
                                    twA+o+LrmzVOAGAhwlz5jBx0EAB4KSDnfTmEgPVOAOAEgvnK/qySY0AEbPbuI4h6ESzOTHtvpsz0
                                    8c1ft2eIAABKbmZOd8/HQtfPXARs4isAp39gThh0/UpBMAoAYPgp1cbxfAx0CQLPUgDg9A/cFAQi
                                    AAFg2EF4ht8MWBcFABZhENJuBTxTAQAgQIWACBAAtB5uiy/QOQREgAAA3ALYKAY9L89WAOD0D7gN
                                    QADkULQIUjw3a6YAALBJuA3wfAUATluAdUUECADABoJniADoT8EC3SNgZwhYQwUACh1sDqFrjecs
                                    AACbBp4nAsDpBCAlAqynAgA1DogABACQvlnYFBxAEAAADI8AwScAAHATgACoZ3npABHgFkAAADYI
                                    PGMRIAAAbAYgAABwCyD8BADFXjIA65MAAAARIAAAbArs42sAAWAgAQQfAgAAhy4EAGATwC2AAMAL
                                    BTBrzRKAAgAAEAAApNwCIAAAGwGBfA0gAAAQfwgAABAAADD2FsDXAAIAABAAAKTcAiAAAAjkawAB
                                    AAAIAAAq8DWAAAAABAAAXMPPAQgAAAryNYAAAAAEAAAgAAAAAQDAHH4OQAAAIfxkNuZNAAAAAgBF
                                    C4AAAPgm3yeDAABAuCEAAEAAoGgBEAAAz/ADrCAAAAABgJMUAAIAAByYBADAV/zgLQgAwCkMEABz
                                    TyQWVAAEAAAgAAAAAQBsdPfXVX4AEARAOX4OAAABAADDDmICAOAP3FKBAMACC053IAAsUAAgAIBx
                                    3E6BAMBCC4AAyONrAESp9woEAG4BAKxdAgDA6R8EgAULnOgAAYCFF8DBSwAA8RFqUQcBoEbdAgCC
                                    EQEAWMwBAWAhhnFc/4MAsICB6MTMWGsFABZkAAQAIoBxc+ZEBwKgPQsZIBoRAHjRMF+iGQSAWwCw
                                    +YP1VQBgocZijvUIAWBh89JhEQcEgAiA0Zu/98PsmBkBgFMbAALALYAIwOkfs4MAwIuIucFhykcg
                                    AAwu9N78vQ/mBwGAFxIAAeAWQATg9I/5MTcCABGA+QAEgFsA6L35m38zZG4EAE552PwxQwgAtwBe
                                    VswCCEcBYKgt/IyaAYu4OUIAIAIw59j8zY4AQL0z+blbwM0QAoBiC6QX2cINCABEAIM3ft/703G9
                                    MD8CABFAw2dr8TZLCAAaLJjLC27BhkKzJCAFgAiwadDwOVq8zZL5EQB44bH5Y5YQAHRZQL34Fmyb
                                    v1kyQwIAEUCDxdrmj81fACACRm0sCDXMEwJABFgUKPhcnNzMkxkSAAyPACHgWVi4bf5mSAAQ+oKI
                                    ABu/hdtMIQAIjgCLRnZ42fzNlDkSAAS/LEIg8zO2aNv8zZEAwEtT8nRqkbZoUzsozdEN3n0EbN6s
                                    vNhzg8qzNVcIAAosxFVfZiEwc3H2PM2WWRIAFHuJhIDF2YJNl9kySwKAkNsAIdB74/fczJZZEgCI
                                    gEsXpeSFYDWbK8yWWRIAiAAxELDpW7DNl1kSAIgAMRC26VuszZd5EgCIgBKL2tH4v93mT/qMmScB
                                    wMYXr/umVDkI1tCZwYyZJwGA24A2C+Kx4d9p88ecmScBgAiweFqsMZfmSQAgArBQ2/DNFA/zlwHx
                                    2cvpBcVCbfM3U24AcBuARRobv7kSACS+sBYvizQ2fzM1hK8A8ALz/2fsOWPtEABgg7BI4/Rvriby
                                    FQCvvNS+ErBAY/M3V24AsKjR+Fl6nuAGAGz6nq/TG+ZJAOAFxuIN5kkAYNMnfiYs4IgBAYBNHws4
                                    vDxL5kgAYNPHAo6oRABg48cCjqhEAGDTxwKOOUIAYOPHrQDmCAGATR+LeEn+1Mxr50gEXMSfBDjr
                                    xbDIYFbrRgDmxw0ATvzw5jtezI8bAFQwZtktAObHDQBO/DjRTY8A77H5EQDY9CE0BLzX5kcAYOOH
                                    wIX88L7fPj8iQADY+AMdnqkQCJtZM+Y24HsDt5aZsUnY5D17z93aYnYEAF5QL6zZMBtmy9wIALyA
                                    XkpzY3bMlbkRAHjRvHxmykyZKzMjAPBCedHMmTkzU+ZGAGBBthCbP/NnnsyMACBq4bXgmktzaZbM
                                    iwAgZIG1uJpVc8rEWYqYGQHgJfBiYHYxS4HzIgAMvBeBpHk2y+bIvAgAQ26hxHxjjnLnRQBYGC2K
                                    pM68eTdD0fMiACyEFkLMP2YocFYEgIUPvA/eBTMUOCsCIG+xs9Dh3fB+mCFzIgCCFjgLG94V74r5
                                    MSsCwGIG3h3vjvlJnpPTbI1cwI4P/4Mq8+i9Z+IG23ZOBMCsh2vTx3xa3M2OOREAFzxQvz0FhIAI
                                    MDsj58TPAMw49YP3zftmdsyIG4CQxch1P0511gezY0YEQNCDs/EjBKwTiAABcOHD6vBbTWz8WNAt
                                    8PRYH8vPiADwh02ABX3uwUE82l8EQNPN36kfC7rfB07vmSk7H8kBsAwwWNRFgNuA1PlIDYBVeGBt
                                    /NBjURcB5qX1fCQGwDKo4DZABJiX9PlICwCbPzjdiQDzYj6CAqDqT+u68oeZ75AIEAHlJQSAUz9Y
                                    2K09VJqVErMxPQCc+sFtgDUIERAWAP6SCLC4W4uoHIxbZ2NqACyDBiLAmkSDWdk2GxMDYBku4K3m
                                    nwgnBERAmX1rWgDY/AG3AVivwwJgFRskmz9Y3EWAOSk7E1MCYBkgQJgjArICwOYPdHxP3QKYka26
                                    B4DNHxABTJqRx2bi9IwvGRKbP1jgRYAZaTUTnQNgBQ8HIAIQAZEBYPMHrnyX/dGwxK33HQPA5g9M
                                    fa9FgPl4bB66BYDNHxABJLltHk4fwrcWBps/iAARYDZG6BIAy0MHRAChs3HLLHQIAJs/4N1HBITe
                                    AFgAgMQ1wC2A2bhN9QBYHi4gAuD6WThTfqE2f0AEYK+oHwA2f8Bij7m4cX+sGAA2f8Bi7xbAXNw8
                                    C34I0OYPiAACVQuAFfhCAyJABJiJx+egUgDY/AELvggwE2E3ADZ/wIIPD+6dfgYAoGcEuAUwD+1v
                                    AJz+AYu+CDAPD8/A7gCw+QMWfRFA6A2AzR+wvmAWHo7AnQGwvJwAbgFEQNYNgGEFLPqwcV89vZQA
                                    I9YbByuzUD4AXP0DFn4RwObnfwYMp80fcPrDHBS4AfDyAbgFICgAnh5Kmz+QehARAblz8NfP/jSM
                                    AA4kuAHwsgHMWJccvNwCbA8AV/8AIoCwGwDDBwAFD6mnDxbALQDjfPncz0FDZ/MHRACef+gNAABu
                                    AfiL534OGTY1DTgF4vmH3QB4iQDrl1sACgTAGvryAEC3PWxNvgEAsAm4BWDzDYDTP4AIIDAAbP4A
                                    0GA/uzIAVCWAWwDqWVNuAJz+ARGA517kBkBNAgw4FZLjbDZE6hhwGoQL9mq/DRDApkBg+J0+HADr
                                    HXleDQD1CACBAaCGAXqvew5yOdZVAbCGvQQAEHPY9UOAADYEtwCBzuLD4vQPAG4AANwCuAXwvK94
                                    zqehBwA3ACoRwIEIAWDYAYI44AkAwwHgYMTkZ30acgAc9PKe8WkoAJwMyeO3AQLgwCcA1C2AWwAE
                                    AAAQHQBPXAepWoA6fA2w1+17ohsAAJsDbgAAAAHwi+t/ALcAzLLcAACw8wBI4RsAFQsAYQGg/gDq
                                    coDyfFvfAABQl4Ng6A2AegVwC0BYAKg+AHADoFoBQjkQCgAACnKg4rIAUHsA4AYAgHAOhgLgEq6r
                                    AMANAAAOVuwOANc8AOAGQKUCgAAAoKq7D1huiAUAACAAAIDWAXD39Y7v/wHADQAAzQ5afg5AAAAA
                                    AmB/lQIAPwgA1zoA4AYAgKbcuCIAALicG2MBAAAIAABAAHzg+ygAcAMAAFQIAD/QATCLm1fcAAAA
                                    AgCA17k5FgAAgAD4ne+hAMANAAAgAAC4ixtYPg0AP8gBAG4AAAABAADsctvXOAIAgJ/yFbIbAABA
                                    APzHT6ACgBsAAKDAYfoQAAAQGBQCAAACbwEEAADkRMAhAABsGvR8nscV/38CAABmh90f/2/ffYYA
                                    MD4CfuMGAAACCQAAEAAAgAAAAAQAACAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAAI
                                    AABAAAAAAgAAEAAAIAAAAAEAAAgAAEAAAAACAAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAAACAAAQ
                                    AACAAAAAHg+Aw8cLAG4AANjDgQwBAICw4FcAeIAA4AZAFQI4rVvnUwLgMBQAkHkDYOMGcAvgoBcY
                                    AK8+1MNQAIyPAOv8EO+fPNxlIABGR4B1XgB8+bCXYQAYfRtgnRcAyg8gPAYI4A8CAgABAAAIAABA
                                    AAAAAgAAEAAAgAAAAAQAACAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAACAAAQAACA
                                    AAAABAAAIAAAAAEAAAgAAEAAAAACAAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAAACAAAEAAAgAAAA
                                    AQAACAAAQAAAAAIAABAAAIAAAAC2+0eAAQCxBQOI6wOHwwAAAABJRU5ErkJggg==" transform="matrix(1 0 0 1 0.1395 0.3488)">
                                    </image>
                                    </svg>
                                    <div class="txt ">Users</div>
                                </div>
                                <div class="left_card left4 d-flex flex-column justify-content-center align-items-center"  @click="checkTablePermission('view drivers', 'drivers')">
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
                                    RD0ieG1wLmlpZDoyRUUzRjA3QzBEN0IxMUVEOEQ1ODk2RjFBMjg5MzY2NSIgeG1wTU06RG9jdW1l
                                    bnRJRD0ieG1wLmRpZDoyRUUzRjA3RDBEN0IxMUVEOEQ1ODk2RjFBMjg5MzY2NSI+IDx4bXBNTTpE
                                    ZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjJFRTNGMDdBMEQ3QjExRUQ4RDU4
                                    OTZGMUEyODkzNjY1IiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjJFRTNGMDdCMEQ3QjExRUQ4
                                    RDU4OTZGMUEyODkzNjY1Ii8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBt
                                    ZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+ReZmuAAAEpJJREFUeNrs3duO68auBdAuQf//ywqC9ZAV
                                    oH2RrUuRc4z3c9KWWOQs2ske27b9AGXdfYCHVwA1rR4BGPIn/W3CAQgAQPFBf+TnEQxAAAAD3+cW
                                    CEAAAAPfcxEIQAAAQz/+mQkDIACAoS8MAAIAGPrCACAAgKEvDAACABj8wgAgAIChH/aeBAEQAMDg
                                    FwQAAQAMfkEAEADA4BcEQAAAAwJBAAQAMPgRBEAAAIMfQQAEADD4EQRAAACDH0EAylg8Agx/UDPY
                                    AIAmDrYB2ACA4Y9a8giwAQDNGtsAsAEAwx81BjYAoCljGwA2AGD4o/bABgA0X2wDwAYADH/UJAgA
                                    oNGiNkEAAA2WsjWqThEAQFNFWAUBADRS1C4IAKCBooZBAACNE7UMAgAaJqhpEADIaZIaJUIACABo
                                    jiDkggCA4Q9qHgQANEJQ+yAAoAGCMwACABofL4wf/yt2zgKx/M8Bo+H1GeZX/t96h8efCWEMAQDD
                                    n9OG/Zl/g3crBCAAAM0GvlAAAgC4/Rv4H30W798WAAEAw5/GQ18YEAIQAECzDx/6woAQgACA4Y+m
                                    LgwIAczCfwcAw/+6IaeZe07OEAIAGpeBhufmLHEfXwGgYZ03wDjuOaopsAEAN1fPVagGAQCNyoDy
                                    nJ0tEADQoAwkz90ZAwEAjensIYR34KxRkh8BgqHT5X0YjGADgBvJaYPG8Pd+nDkEAAgb/nhXzh4C
                                    ABgoeGcgAOD233WIGCTenzOIAABhwx/v0llEAAADA+8UBADc/rsOCYOidwgYziQIAGg0boi2Ac4m
                                    AgAYCHjnIABAyg3DIBACnFEEADD8EQKcVQQA0PhRCyAA4Pav4SMEOLMIAKDRozZAAMDtX4NHjTi7
                                    CACgsaNWQADADUJDR804wwgAoJGjdkAAwM1BA0cNOcsIAKBxo5ZAAMCNAXCmEQDAjQ01BQIAbgoa
                                    NWrLFgABAA0a1BgIALghAM44AgBuZqDWQACgzc1AQ0bN2QIgAKARg9oDAQAAWwAEAFo1Azcw1CAI
                                    AACAAIDbP6jFjmcfAQANF9QkCAAAgADAWyquAN20UJvZPQABAAAQAHDDAjUKAgAvWf0BeoEAAG5W
                                    oFYRAAAAAYB2qq383KiwBdATEAAAAAEANylQuyAA8JJVH6A3IADgBgVqGAEAABAAAAABgPoqfcdn
                                    dUoXlWrZ7wAEAABAAAAABAA4mfU/ahoEAA7iuz1Ar0AAAAABAOZhVYraBgEAABAAAAABgHasSAEE
                                    AA7kV70g5OoZCAAAIAAAAAIAACAAwFX8ABC1DgIAACAA8A2/5gVAAADA5QEBAAAEAABAAICr+FU0
                                    ah4EAABAAAAABAAAQAAAAAQAAEAAAAAEAABAAAAAAQAAEAAAAAEAABAAAAABAAAQAAAAAQAAEAAA
                                    AAEAABAAAAABAAAQAAAAAQAAEAAAAAEAABAAAAABAAAEALjX5hGg5kEAAAAEAABAAAAABABeGh4B
                                    oHcgAAAAAgDT8Kto1DoIAACAAAAACAAAgADAa1V+zeu7UbqrUuP+DQABAAAQAAAAAQAAEADgCH4H
                                    gNoGAQAAEAD4hl/1AnoFAgBTsypFTYMAAAAIAACAAMAulb7bszKli0q17Pt/AQAAEAAAAAEALuJr
                                    ANQwCAAcxHd8gN6AAIAbFKhdBAAAQACgrWqrPjcp3P71BAQAAEAAwI0K1CoIALzNyg/QCwQAcLMC
                                    NYoAAAAIALRVcfXnhoXazO4BCAAAgACAmxaoSRAAeFvVFaCGi1rMPPsIAACAAIAtAKhBt38EAABA
                                    AMANDNQeCAD8ovJKUCNGzWWcdQQAEAJQayAA4GYAOOMIALiZgRoDAYCsG4IGjdpy+0cAQKMGNQUC
                                    AG4K4EyDAIAbG6glBADod2PQuFFDbv8IAGjgoHZAACDp5qCRk1ozbv8IAGjoHgFqBQQAMm8QGjtJ
                                    NeL2jwAAQgBqAwQA3CQ0errXhNs/AgAIAagFEABwo9D46V4Dbv8IAGgsQgCGPwgAIATgnYMAgBuG
                                    gWD4O5sIAKDR/BkMgkDvwW/4gwAAtgHeKQgA4MZhYHiXziICAGg8P74S8P6cQQQAcIPEOwMBAPJu
                                    IAaKd+XsIQBAcAgQBLwfZ44WVo8APr5hasJu/GADgC2AwYN34KwhACAEJA0gQcBzd8YQABACDCQ8
                                    Z2cLAQCNyoDCc3WmmJAfAcJ5A0vjPu45AjYAuLG4uXpuzhIIAGhcBprn5AzBbr4C4IoGpqH/f8Bp
                                    7o+fCeoDAQAhQBgw9A1/EAAQAoQBQ9/wBwEAISDodjyafA4MfwQAoGEgMPBBAABbgIsH7bj5n4/b
                                    PwIACAFFbt/DQDf8yeW/A4CGlx0aDH9nAQEAND5wBhAAQAMEtY8AABohqHn68CNAZmuIvpPG4Acb
                                    ADRIUNsgAKBRgpoGAQANE9QyCABonKCGQQBAAwW1C4/4twCo1Ej9GwIY/GADgMYKahQEADRYUJsg
                                    AKDRgpqEx/wGgEr8BoAKtSkMIACAoY8wAAIAGPwIAyAAgKGPMAACAJoi5NW9IIAAgMEPtgIgAGDo
                                    g60ACAAY/GArAAIAhj7YCoAAgMEPggAIABj8kHDOhAEEAAx+sBUAAQCDHwQBEAAw+EEQAAEAgx8E
                                    ARAAMPhBEEAAAIMfBAEEAAx+QBCgp8Uj4K/mYPiDkI8NAJoBYBuADQCGP9CxB+gDNgAY/ICNADYA
                                    SPuAywE2ADjUgG0ANgAY/kD/3qF/CAA4vIBLBJ34CsBhBXi3r/haQADA8KeBoXYQBAQADH5qDeyZ
                                    /3+rx4yeIwQIABj+FBjws30OdWsbgACAwW/Iew7q2jYAAQDD37D3zNS8bQACAJqgYc+D5+s82AYg
                                    ABj+GPbegzNiG4AAYPBj4HtPzo5tAAKA4Y+h7x06T0IAAoDhj4HvHTtj1/cyZ0wAwOA39Jnu/Tt3
                                    tgECAIa/oY8wgG2AAIDhb+gjDGAbIABg8Bv6CAMIAQIAhr+hjzCAECAAYPgb/ITVnHN8XC90jgUA
                                    gx9DH1sB2wDOtngEhn/BhqtJoDb1SGwAFLbbPtgK2AQgABj+Bj/MV8N6wGc9Uw84ka8ADP9Zm6aD
                                    j5pG/7QBULhu/GAjENxL9QYbAMPf7QjUvJ6KDYBCdduHPudA77AJEAAMf4Mfgs+GPvK6x+ojB/AV
                                    gOF/ZXNzaEFI1m8FAMWooQECs74rAChCTQxwhvTfy/gNgMJz44c6Z0rf+b0X6zk2AIa/2wo4Y3oy
                                    AoBC05TAmdObEQAU2GmNCHD+9GgBQGG5gQDOol4tACgozQZwNvVsAUAhlW8wgHOqdwsACsjNAnBm
                                    9XABQOG4TQDOr14uACgYNwjAWdbTBQCF4tYAONd6uwCgQNwUAGdcjxcAFIbbAeC86/UCgIJwIwCc
                                    fT1fAFAIbgGAPqD3CwA49IB+IAQIAF7+3oNu+AN6Q3gISA4AqcMfQJ8wD2IDgOEPoF9Ez4XVS3aQ
                                    AZ70Dr+YtwEw/A1/wDbAjBAAvFiHFtBPzAoBwAt1WAF9xcwQALzI+w6o4Q/oMWaHACCdA+g3QkBe
                                    ANgcRgB9xxzJCgCGP4D+Q1gAMPwB9CEzJSwAGP4A+pHZEhYAtpCDZvgDQoAZIwA4YAB6lBCQGwA2
                                    Bwtgil6lXxXQ5X8MyPAn0aY+mbxvbY3PXvm6X5u8CMMfQ37Ov1H9CgFCgACA4U9gkN3Utj4mBAgA
                                    mqbhT0btfvr51bwQgABg+CtNAz/8GTkDQoAtgABg+KNGPT/nQggQAgSA/ocDQx/bASFACBAAgpqs
                                    pmboIwwIAQgAhj/qEGFACLAFEAC6HwIMfYQBIUAIuNRS9HAb/lxZd4a/94Y+2M5a6DAretQbtgLY
                                    AgRtAAx/3Brxfm0BXCQCA4BCx2DA+9YbCQsAmwLHIMD7FwJsAbICgIOJxo96EAKEgNANgKJGo0d9
                                    6JcEBQCrfzR21IsQYAsQFgAMfzRy1A/658n8lwAVb9fGDUfXk/NMK8ukB83wRw2htujUS6erHz8C
                                    VLCdmrMGjTrTUykYABwqNGTUHUJAWACw+kdoRA2iv17IjwAVp6YLx9Sj848NQGgzd/jVC2oTvVYA
                                    gBOaqwaLOkUIaBIA3P5xs0LNou+GBQDDH40UtQuhGwDDn2fNUwNFHaMHNwsAm8LDzQk1jV5sAwAa
                                    JWqbziFgur9xcQgkTg0S1Dg2AIrf8L+rKWqMqHf05uYbAHAjArWfFAKm/LsWxS5haoDgDGADgOGv
                                    8YGzoFcHzI5FgaPhgTMhBORdHG0A3P41OnA29O1Ai6JWRBc2Nw0OhICU/j397LABQFPLbo4CrrAs
                                    BIReHFeN3+1fDcQ3ueG9Tnt29KDjzsdW4Cy2CgCGvwZGz7oc3rkQIATUnhnryYWL4U9WCB1qQQgo
                                    UJ+bs2oD4PZv+Ku76z+X+hACOgSB8u9jPbFYNWHDH/X26jOrFyGgUi22ev42AGDoCwMQeC7PCABu
                                    /27/qC1hwBaAyfnvAGD4nz/UNGzPzVmj/QbA7V9DQi3ZCtgEYAOgYRv+bq14vs4e3QOAYtSADCY8
                                    b2cQGwC3f43HIMLzdxYRANBwDB68D2eSaazhxaeJo176vR/DEGwAcNMw/L0rZxPOCgBu/xpM92Gi
                                    Vrw3ZxQBAMPfAMF7dFYRANz+NZSuQwPv1JmltVUjALUR9n4NR/jxFQBuEoa/oOfsIgAEFJcmr4Go
                                    C4QA+Mn8CgCNw+Dn7/dvSGID4PaPGyBqQZhHAMDt32dEvfuMCAASvmbos6IGfFaSA4AiQlOkw3v3
                                    7hEAIHwYGgbq3GdHAGhYPNb/GoNngHcMNgBgQIS+V+9WjRMUANz+NQTDAu/SM+HLAKBg0CQR5MAG
                                    wO3fkDNEUNeeEQIAGoBnhXflWdEuAFQrErd/NMvM9+MdgQ0Ahpkho57x7BAAQNMUyIBdAcD63/DC
                                    8FHHniU2AIDm6ZmDAOD2r3HiuV77nD1rNcwFAUBBgOFkQIENABoonrNgpXYRAOZi/Y+hZSABBwQA
                                    B08jxXP37Dx3bADc/kFDvex5eWYgAGAAGWpqFe8BAQA0VgEJOC0AVDqI1v8GjnfieeC9YAMAbryG
                                    DPDK6hFortz+jobaRH2y45wc8k7W4gdTYdLpkI+wzwt8dja2I2ahDQC4bRn8UPtsbJ+EAb8BUFB4
                                    bz4X3t19z3a7631V3gBY/9O94Y5GnwW47ly81UMWh1Vx4T36+/EuWz7LbU8AgLvY6Dw+wJu/Wa1j
                                    +B/9z1wcILxXQ9XgV+O0HP5P/9k2AIpstqY4NMlyQ9bgf6/GR/Eg4B03mw2Ll4ubkiBg8Ktl8sKT
                                    /w4AMzfHYcDsaizj4n8e3w1+9W343/G3jMoBQJrOas7D4Pn4/Q91pU+dOUCo/Q5tAKjSJN2Wjh/c
                                    nqm6JvhStkr42AZoTrj1k8e/BaCZV2yWGi3qWa/hy3e4BB0yNFw4ow7VIiWDkg0AlYe35kuXEKqO
                                    EQDomTRtA3Dr13OYLwB4kWjKIGwSFuIWB49m71GdoHbhzQ0AxVOcR6CRcno9qSkEACgymDVtKobJ
                                    SjXr8iEAgAaOWz8IAJo46gf1AgIATNJU3eioMvzVKQIAL/kOTnNFQNSDEABAs0coBAEADVbjp2oQ
                                    VJsIAKDR4r2DAMB/fPeWcRPE8NeLEADQbP2tBAU99YgAAIYEhikIAGBgINCBAABCAN4fCAAZqvzo
                                    pkMDdoM0/H0OBAADDwMFgQ09usfzsAEAw0VIAxsAwKARzEAAmIsVE0IA3gNmlQ0AGrObp1u/swQp
                                    AcAWAA0azxsz6qAAMDxgcCP1jCFqNo3Fg/bZMaTc+tGb8j774oGDgSVQQd4sWjx4MLw8O8ibQUuD
                                    24oQ4PZrmHlWzhRmz856Whu9CAeESk1ccDXgMPxvtTZ8IRoJlQbe5hmAwX93ABhNPtymwWArYPCD
                                    of/8/K2hL04DQhgw9KHzoN+1AfCi8XxRE3jPIRYpHQAijGcBAAAI3AAAAKEBwNcAANDLsAEAAB4G
                                    AFsAAGh6+7cBAAAbAFsAAEi4/dsAAIANgC0AACTc/t/dAAgBANBo+L8bAACAZt4NALYAANDk9m8D
                                    AACBw39vALAFAIAm9m4AhAAAKH77/yQACAEAUHz4fxoAhAAAKDz8vwkAAEBh3wQAWwAAKHj7P2ID
                                    IAQAQLHhf0QAEAIAoNjwPyoACAEAUGj4HxkAhAAAKDL8jw4AQgAAFBj+/1pP/AM37woA5rxcL9X+
                                    YAAw/OcOAEIAAEw6Q5fqHwAADP/91os/iN8FAMAEl+al6wcDAMP//g2AbQAATHQ5Xif4wIIAAAZ/
                                    UAAQBAAw+IMDgCAAgMEfHAB+e0DCAACGfkgAEAYAMPTDA4AwAIChHx4Anj1ogQAAA3+HfwQYABkK
                                    0vliC0glAAAAAElFTkSuQmCC" transform="matrix(1 0 0 1 0.186 0.0233)">
                                    </image>
                                    </svg>
                                    <div class="txt ">Drivers</div>
                                </div>
                                <div class="left_card left5 d-flex flex-column justify-content-center align-items-center" @click="checkTablePermission('view delivery companies', 'delivery_companies')">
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
                                    RD0ieG1wLmlpZDoyOEI3MzFEMzBEN0IxMUVEODhDNERBNDUwMzc2OENDMCIgeG1wTU06RG9jdW1l
                                    bnRJRD0ieG1wLmRpZDoyOEI3MzFENDBEN0IxMUVEODhDNERBNDUwMzc2OENDMCI+IDx4bXBNTTpE
                                    ZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjI4QjczMUQxMEQ3QjExRUQ4OEM0
                                    REE0NTAzNzY4Q0MwIiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjI4QjczMUQyMEQ3QjExRUQ4
                                    OEM0REE0NTAzNzY4Q0MwIi8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBt
                                    ZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+utH0OwAADAhJREFUeNrs3dty28gSRUGBgf//5ZqYB4fD
                                    MmWKNi7VtTOfz5FJEN29UNJIW1V9AABZHi4BAAgAAEAAAAACAAAQAACAAAAABAAAIAAAAAEAAAgA
                                    AEAAAAACAAAQAACAAAAABAAAIAAAAAEAAAgAABAAAIAAAAAEAAAgAAAAAQAACAAAQAAAAAIAABAA
                                    AIAAAAAEAAAgAAAAAQAACAAAQAAAAAIAABAAACAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAA
                                    AAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAEAAAAACAAAQAACAAAAABAAAIAAAAAEAAAgAAEAA
                                    AAACAAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAIAAAAAEAAAgAAAAAQAACAAAQAAAAAIAABAAAIAA
                                    AAAEAAAgAAAAAQAACAAAQAAAAAIAABAAAIAAAAAB4BIAgAAAAAQAACAAAAABAAAIAABAAAAAAgAA
                                    EAAAgAAAAAQAACAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAEAAAgAAEAAAAACAAAQAACAAAAABAAA
                                    IAAAAAEAAAgAAEAAAAACAAAQAACAAAAABAAA8Mx21BeqKlfzgMvoEgCd9nbm2l0Chz4wel8RAwgA
                                    Bz8QvNcIAX7hZwAc/oB9BwGARQjYfxAAWHyAfQgBgEUH2I8QAFhsAAgAADyYIACwyAAQAAB4QEEA
                                    AAACAAAQAACAAFiY768BIAAAAAEAANzEnwPuz5/wBL7i24yYAAAAAgAAEAAAgAAAAAEAAAgAAEAA
                                    AAACAAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAAACAAAQAACAAAAABAAAIAAAAAEAAAgAABAAAECC
                                    fdB7qaGf0ZT3tVluAALAAZmnhABAH6t/C8Dh7zMDICwAHCQ+OwBCJwCIAACCAsDhAQAmAACAAAAA
                                    BABt+VYOgAAgkN8JACAAAAABAAAIgE+MjgHABAARB0BKADhAfHYAhE4AHCQ+MwD+woQ/B/zjQPHf
                                    lDv4AQgKAAcMALzJDwECgAAAAAQAACAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAIBj7S4B
                                    QDR/STX0j8mZAAAgggJDSAAAQGAI+BbAPTfYn2wuEUCLfXr0fmwC0Ovw/+7/BoAee7YA4OVNVG46
                                    ABEgABABAPZjAeDGEQEAIkAAAIAIEAAAgABQiwDY1wUAAIgAAQAACAAAMAX4bK+qkW/sTX79LgBR
                                    9uBD/1nwCAEA3jk7lj03Hg7/pyEAAOMnAA69QUUH8KbE/a4O/lpLXkM/BGgSACB6As8MAQAAgQSA
                                    KQCAKUDgmSEAAMAEAABMARKmAAIAABFgAgAAJEwBBIAqBLDfmwAAAAlTAAEAAIE/EPj4MOq+4kYA
                                    gJYTAAeewx/A/h80BXg4+H55/w5/ANTOW5lTfnPuSfUnSgB7zHrXtf019kOAABAYRQIAAM7VckQu
                                    AAAgcAogAAAgcAogAADgmilAqwgQAAAQSAAAQOAUQAAAgAkAAJAwBRAAAHB9BAgAAAh0+xRAAADA
                                    PVOAWyNAAABAIAEAAIFTAAEAACYAAEDCFEAAAMD9ESAAACDQ5VMAAQAAgVMAAQAAgVMAAQAAfaYA
                                    l0WAAACAQAIAAAKnAAIAAEwAAICEKcAe/GGV18kiGwGwztpfZs9OnQA4VHF/AdF7ycMFBfcZcOgU
                                    wATApowIAOi5j/ghQADoPQU4JQIEAJgCAIGSAsBGDIApgAkAAJgAAABBUwABAADrRIAAmPQhAMDV
                                    UwATABCeQOA+IAAAIHAKkBYAnsZwvwET9oN/joCHDwHcZ0Ce1G8BbDZoHP5A8hRg92EAgAkAABAw
                                    BRAAALB2BAgAAAj0V1MAAQAAgVMAAQAAgVMAAQAAM6YAb0WAAACAQAIAAAKnAAIAAEwAAICEKYAA
                                    AIB5ESAAACDQyymAAACAwCmAAACAwCmAAACAuVOAEgAAgAAAgOQpgAAAABMAAGDgFOA3+4lfu3x+
                                    bjgA/mlPPuosrc97/FkTAIf/mspnB5DhjABwgMwIAQB6TAFO2duPDgAHhwgAIGwC4MAAgN5TgNMm
                                    AJgCALDAvi4AACBwCiAAACCQAAAAAQAANHXUtwFKAACACQAAIADA3wYAGLsvPzq+KBz+AKw1AXBo
                                    AEBgAIiAGU/+PkOA4fYTD5H/+VWyax38AAgAh8oByjUEoCP/FQAACAAAoLkjJsMlAADABAAAEAAA
                                    gAAAAAQAACAAAIBV7C4BfOnI32TpFzqBtSkAIGBTefW1BQFYmwIAhm4s3/13xQBYmwIAhm8uf3ot
                                    QgCsTQEAAZuLEABrUwBA8OYiBLA2rU0BAMGbixDA2rQ2L+P3AGCD8T7APR34PgQAUzeXGviewL1s
                                    vxEAEHhQ1ocQwP1r7xEAEPuULAJwz3qfAgBCD0URgHvV+xUA2GC8b3CPet8CAAvN+wf3pvcvALDA
                                    XAdwT7oOAgALy/UA96LrIQCwoFwXcA8mXhe/Chhe2yYterA+rU0BgJI+5+B/9v+vC6+Pvx2AtWlt
                                    CgBsMBdvLK++bl10nUQA1ma/GGi1Nv0MAPzcBLZB/w5MW5+T/h0BAE2eMO5Y9GeHgO9xMmVtbtam
                                    AMAGM7H4TQMgb222iAABQPLmsjV6LaYAiPN+YTz6W3YCgMQNpuOCNgmAvgfuGa/p9kAXACRuMEmv
                                    zRSA1Z7+7R0CAA7fYFZYwCYBiHMEANgIPakhzq1NAQBJTxeehrA2vV4BgCcMCxaszaERcNsUQACA
                                    TQYIJABwiHr94N4OXJsCgI48rQIIAIh/ej7qfQgrutxD1maDtSkAACDQ7hLEFLenf9xPuCd8DiYA
                                    IGjAvZz8fgQAAAQSAAAgAGAE43KAF/ukAABAnAe+LwEANhkgkAAAAAEAAAgAAGCaTQBcdJEBwAQA
                                    ALj9wVQAwDr8znbcwxxy+AuAGy44NhnAntPhLBIAABD4ICoATAEAmHv2fHn+7K7P5RFgPA3A7Q+d
                                    AsA0oKM66Gtsron7D2vT2nzOtwAAIJAAgJwnDHBPIwBo7ahRmE3mnOuKe4hj95hbrqsAAE9KgAkA
                                    OEABazNhbxEAkLHBGN3S8V4qa/O+tSkAsMkABBIAeJr2esG9Hrg2BQApU4CVFm41v45gbQ5YmwIA
                                    TxteH7j3A9emAMBGM/t1efpnlSmAtSkA4JJF0m2j8eQP1qYAgLAIqMWuG1ibA9amAMDTxr3/tid/
                                    6BkB49emACD9SeOug7gWvl4wfW1Wwtrc3bvw26G8XfBvOPyZFgFlba5FAGCTuWazMeoHa7NVnB/2
                                    Yqrsb1y+CXReL7X6moaha/Ou19lubQoAbDRzOPyxNq3Nb/NDgGCDAQIJABx4gLUZeD0EABaW6wDu
                                    ycDrIACwwLx/cG8Gvn8BgIXmfYN7NPB9CwAsuDXfq8Mfa9P7FQAQtNE4+BGt3qMAgLCNxuGPe9j7
                                    EgAQttE4/HEvez+H8rcASNhoasB7AGvT2jQBgICF6gf9sDa9bhMACHvicPBjbVqbAgBCNhuHPtbm
                                    T9anAIDxm42DH3qG+vi1KQDg+hhw6IO1KQCg8YZzxKbjsIeeazN+fW5V5bYCgDD+M0AAEAAAgAAA
                                    AAQAACAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAAIAABAAAAAAgAAEAAAIAAAAAEA
                                    AAgAAEAAAAACAAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAAACAAAQAACAAAAABAAAIAAAQAAAAAIA
                                    ABAAAIAAAAAEAAAgAAAAAQAACAAAQAAAAAIAABAAAIAAAAAEAAAgAAAAAQAACAAAQAAAgAAAAAQA
                                    ACAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAEAAAgA
                                    AEAAAAACAAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAAACAAAQAACAAAAABAAAIAAAAAEAAAgAABAA
                                    AIAAAAAEAAAgAAAAAQAACAAAQAAAAAIAABAAAIAAAAAEAAAgAAAAAQAACAAAQAAAAAIAABAAACAA
                                    AAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAICL/SfAAAnFay0s6x6IAAAAAElFTkSuQmCC" transform="matrix(1 0 0 1 -0.3023 -0.7674)">
                                    </image>
                                    </svg>
    
                                    <div class="txt ">Delivery Co</div>
                                </div>
                                <div class="left_card left6 d-flex flex-column justify-content-center align-items-center" style="cursor: pointer;"
                                @click="checkTablePermission('view customers', 'managecustomers')">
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
                                    RD0ieG1wLmlpZDoyMDhEREJCRjBEN0IxMUVEOTQ1Q0JBQjMyMjYwMDAxRCIgeG1wTU06RG9jdW1l
                                    bnRJRD0ieG1wLmRpZDoyMDhEREJDMDBEN0IxMUVEOTQ1Q0JBQjMyMjYwMDAxRCI+IDx4bXBNTTpE
                                    ZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjIwOEREQkJEMEQ3QjExRUQ5NDVD
                                    QkFCMzIyNjAwMDFEIiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjIwOEREQkJFMEQ3QjExRUQ5
                                    NDVDQkFCMzIyNjAwMDFEIi8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBt
                                    ZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+52tSmgAAGpxJREFUeNrs3dluHUaSRVEm4P//5SwUYBlV
                                    FsU75RDD2m89uM0bsfPEoapFji8AZZlz/vbfevCPjP/7L8YwRKAoXjfQowDMF//RoQAACgCA3AVg
                                    vvmPDwUAUAAAKAAAFAAASQrA/OSf1wAABQCAAgBAAQCgAABQAAAoAAAUAAAKAAAFAIACAEABAKAA
                                    AFAAACgAABQAAAoAAAUAgAIAQAEAoAAAUAAAKAAAFAAACgAABQBQABQAAAoAoAAoAAAUAEABUAAA
                                    BQCAAqAAAAoAAAVAAQAUAAAKAAAFAIACAEABAKAAAFAAACgAABQAAAoAAAUAgAIAQAEAoAAAUAAA
                                    KAAAFAAACgAABQCAAgBAAQCgAABQAAAoAAAUAAAKAAAFAFAAFAAACgCgACgAgAIAQAFQAAAFAIAC
                                    oAAACgAABQCAAgBAAQCgAAC7D9jD/5UMHt+6o1kLwIdf9rEv85F7+hMUAGDdIZgZvb5YAJ6dWag/
                                    AAhaAF52TwGAAgCsOQQzq9sBDumrF3UE+bozHf/f3FMAoAAA5w9YKMeDHNL56swUgM+8UwCgAACf
                                    HYKZ3fNgh3Q+O6fmBWB+vnYRCwUAuFkArrvuEKQrAHPN2u0dCgDw7iGYFXx3CFIVgLlw7xYPBQAI
                                    UACuOe8OpCkAc/HeLR4KABCkAFzx3h1IUQDmhr1bPBQAIFABOO6+OxC+AMxNe7d4KABAsAJw1H93
                                    IHQBmBv3bvFQAICABeDYG3AHwhaAuXnvFg8FAPjgEMzsb8EdCFcAjjhl71AAgPgFYOt7cAhCFYBj
                                    Ptk7FADg80OQugQ4BGEKwFGP7B0KALDmEKQtAQ5BiAJw3B97hwIArDsEKUuAQ3C9AFzxxt6hAABr
                                    D0G6EuAQXC0A13yxdygAwPpDkKoEOATXCsBVT+wdCgCw5xCkKQEOwZUCcN0Pe4cCAOw9BOF/ToBD
                                    cLwAhHDC3qEAAPsPQeg/DXAIjhaAMIXQ3hGZvy7/3u10uaRQLUrP9cE4DgX/fGfPgd5ZZYfT/jVR
                                    OczhKzlMvC3BQsBFBeANP9P/1EAO1zn+Gz2Xw3JYAQgcKuS7F4xKwLpZdPiM22ahAMhiBaCfcOS7
                                    H4xKQA+HS/z/fshhOawA1AwV4t0Lxs4lYPqM9z+7AiCLFYDe0hHvbjB2LQHT57v/uRUADisAvaUj
                                    3/1g7FYCps8X4/MqABxWAIhHvBjBGP4HBnG41g4VAA4rAKQjXpxgrP6nAbPo50pZ4BQAWawAkI54
                                    sYKxcgmYPlOcz6YAcFgBIB3x4gVj1RIwfZ44n0sBkMUKAOmIFzMYqwVNRYdT70gB4LACQDzixQ3G
                                    SiWgmsPpd6MAyGEFgHTEix2MVf7YXAEI9jkUAFmsAJCOePGDMfuxqeZwiVKmAMhhBYB4xMsRjJn/
                                    6pECEPD9KQByWAEgHfFyBeNMtvNbjzjjZxo8l8WyWAGoHJ4KQDwvFIC681cAOKwAkI54xYIxy28i
                                    UwCCvjUFQBYrAKQjXt5gnMH3XNnhmf2NKQByWAEgHvFyB+MMvGcFIPD7UgDksAJAOuLlD8YZcMdR
                                    hjOazV0BkMUKAOmI1ywYZ7DddnF4Zn1TCgCHFQDiEa9OMM5Ae+3k8Mz4nhQADisApCNezWCcF/cZ
                                    bTCjwcwVAFmsAJCOeKeCUXhymMMc5rACUFU64Sk8hSeHOcxjBSCRdOOryA8rEZ6Ck8McTuzwyixW
                                    AIj3kijEE54c5jCHOawANGudxBOeHG7qMYdLFoBeDgvPjwUhnvDM7rAiy+HsJZbDCoDwFJ4c5jCH
                                    OcxjBeCcHMQTnhzmMIcVAAWgmXTEE54VHPanABzOXmI5rABckY54wlMB4DCH6zjcwmMFYJ0QxBOe
                                    SiyHOXw/IxVZBeCKEMQTnhzmMIc5rAA0a53EE54cbuQxh8sXgPoOC8+lIhBPeGZ3WJHlcPYSy2EF
                                    4NpBJp7wVAA4zOEaDpf2WAEgnvDkMIc5XM1hRVYBuCYA8YQnhznMYQVAAWgmHfGEpwLAYQ7Xcbis
                                    xwrAnsUTT3gqsRzm8H2PFFkF4MriiSc8OcxhDnNYAWjWOoknPDlc3GMOtyoANR0WntsWTjzhmd1h
                                    RZbD2UsshxMXgNtf3Ej89YeWtVl4Tg5zmMMtHQ7t8Y4CUKXKDrPYJ3Lw8Jx2VtbhZR5zWBand/iB
                                    eG1+R+XGYzfN72p4cpjDW2Z4uADIEQ6vd/gP4nUeFvEOzPJAeJo7hznMYbP8yeFvxDOotf+ZjXl+
                                    M9PN4WnmwpPDHDbTRw7/SzwDWi+duX4z143hadYc5jCHOfyMw/8jnuEQ79hsN4WnOXOYwxzm8LMO
                                    /y2eweyTznzPhKcZ73XYjP81YwVAFqd3WHgKzyLhab4c5jCHOfxiATCQ/dIRb294mq3wTC2xAiCL
                                    rwxZeB6Tjnj7wtNcOcxhDnNYAQgrHfGEp/DkMIdlsQLQVDriCU8Oc5jDHFYAGkpHPuHJYQ5zmMMK
                                    QEPhyCc8K3nMYQ5zWAEgHAGFJ4c5zGEOKwBEI6Hw7OoxhzksixWANqIQWHjymMMcRjqPTxYAApF1
                                    R3ae/CEqHOYwh1GmNJz+UcDkI13m8OQwhzmMOg5f+BGU5Osr3D/7T/6LVDjcPDgLOMxjWTwG8Qh3
                                    Y+9FfpMaj/s5vLsAyGIen3P4onjka3r8C4Unh5se/80OKwEcPuPwZfHI1/D4HwhPAcphDnOYw4++
                                    EfvhLwGQj3DbdnsgPDnMYw7zmMM/OfzgbwEKUMJt2emh8BSgHOYwhx3/P/0PnvgxAOQj3PI9HgxP
                                    DnOYwxzm8JsFgHykW767w+EZdg7IGZwcRgmHX/xBgOQj3JKdXQpPDvOYwzzm8JsFQIASbsmuLoan
                                    AOUwhznc/vi/WwDIR7iP93M5PDnMYQ5zmMMf/C4g8pHu7Z0ECE8Oc/ijvQRxOM2b53BAhxf8MkDy
                                    ES5zeHJYgeUwj3s6vOi3AQtQxz9zeApQDnOYw+1u4aoCQD7BmT08OcxhDnO4l8MLxSOftpk9PDks
                                    OCs4nDobOHzQ4Q3ikY9w2cOTwwosh3lc3+FN4glQxz97eApQDnOYw6Vv3M4CQD7zzB6eHDZPDnO4
                                    rsObxSOftpk9PDlsjhUcLpchHM5RAE4PbpAu/vwShqcANTsOy+Ja34gdFE8JMLfs4clhc+Mwh+s4
                                    fFi8U0McpIs9s8ThKUDNi8OyuIbDF8RTAmLN6sqckocnh82qgsNl84XDsQsA8WLM6dqMioRn2f2Y
                                    EYc53OAbscvi7RzsIF3c+RQKTw43nQ+HZXF6hwOIt2u4pAs8m2LhqQRwmMOyOJ/DQcTbMWDSBZ5J
                                    wfBUZJvNpKjDsrjRTEZh8UgXeB6Fw5PHHOawLM7xjVhA8VYNm3SBZ1E8PDncYBYclsXpHS7cPIWn
                                    8LQ3s+CwvblLCgDxhKedmQeHOWweCgDxhKedmQeHOawAGDLxhGewnfk56hyWO2aiAAhP4ZkoPDnc
                                    JTwVAA4rAAZsLsKTwxzmMIcVAK2TeMJTeHKYw7JYASCd2QhPDpcMTw7L4uSzUQCEp/DksPlwWIlV
                                    AAyWeMLTjsyHwxxWALRO4glP4Wk+HOZwyVtV7dcBV5aulnjCk8Mc5rAiqwAkGugM/u/PI57fpc5h
                                    DnOYwwpAgoHOpF+H8OQwhznMYQ6XLwAj4Nc1iCc8OZxmVhyOmS8cLlwAqkoX+esSnlzxdXE4Q7as
                                    HMzgsAJwUrjIX5/w5DCHOcxhBUDr3Chc1K9TeNYMz8lhDnM4zdfZugBEke70EEaRhyo84wRBJodr
                                    hCeHo2Zbtjd3zePuBeDmh7/9UISn4FRkORwlUzJmsQKQODyj/OSN0VI8BYDDHOYwhxWAw8ML9Vs3
                                    Ln8G4Zk3PCeHOczhEh63LAA3pIso3M3PIjzzlVgOczh7FnM4iMddCkB04W4+ojvi1QhPDsf4TBx2
                                    /DmsAJQIztOfS3hymMMc5nBHh5OLNwoKd/rzCU8OZ/eYw7ELgCxWAI5KVyU4T3xO4cnh7A5f8VgB
                                    4HB6h4uFZzXhHskhPOsVgMoO7/y8HI5VYieHFYCTrbN6cH73uYVnrfDkMIc53LcEtCgAq6XrItx3
                                    n1945g5PDmcOTw7vyKLODh/3OHsBuP3jI2cA+YQnhzMXkLRFVgEol4P9HE4cnhFaX+XPJDw5zGEO
                                    c7iyw8RbupxJPOHJYQ5zmMMKQM/FTOIJTw5zmMMcju6xArBvGZN4JcOTwxzmMIcVgAbLGD6v8OQw
                                    hznMYQWgj3jD5xaedulzc5jDCkCf4Q+fX3gKEJ9fAZDFLRwWnsePnzkoABzmMIc5rAB0+q43iXzC
                                    097MgsOyWAEoP+hx+d/fdibCk8Mc5jCHexSASTizEZ5lPeYwh2Vxwtl0LADjKyaz03wShieHzUgB
                                    4LACkHSoUYVrOScFoKzDbWalAMhiBSDHMLMEZ4R5KQCN92JWHOZwn7tVvQBkE67NzIRnC4dLz4zD
                                    slgBiDvE7MFZem7Ck8Mc5jCHLztcULwqwt2ST3hy2Pw4zOMODhcTr2pwnpqhHwXcaAcc5jCHe9+y
                                    Kr8MqLpwp+QTnhw2Rw7zuIvDh8XbMbRuwVlijonDk8PmyGEO13D4gnirhtZVuBKzTB6eHDZLDnM4
                                    v8OXxPt0YKRLPssC4clhDnMYuR2+KN47AyPcunlenWWR8Ew3dw5zmMPuWpQC8MzQyLZWwBDzLBae
                                    HG44z2YO81gmAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA
                                    AABQkzHnNAWgLp8+8GGEgAIAoO6hVwwABQCAg68QAAoAAEdfGQAUAACOvjIAKAAAHH5FAFAAADj8
                                    igCgAABw+BUBQAEA0P7wKwKAAgA4/FAEAAUAcPyVAAAKAODwKwIAFADA8VcCACgAgMOvCABQAADH
                                    XwkAoAAAjr8SAEABABx/JQCAAgC0PP6j6ecAoAAAbY7/8PkAKABA/eM/fGYACgDQ5xAOnx+AAgD0
                                    OH7DPJQAQAEA+hy7YTZKAKAAAH0O3DAnJQBQAABHzbyUAEABAIoes2F25gYoAIAjZn7mBygAgONl
                                    juYIKABAhaM1zNRMAQUA6HWshrmaK6AAAI6U+ZovoAAAjpM5mzOgAABVDpOjZNaAAgA4SDBzQAEA
                                    Kh8jh8jcAQUA8J0ozB5QAADfhcL8AQUAcHxgD4ACAOQ9PI6OXQAKAOC7TtgHoAAAvuOEnQAKAODY
                                    wE4ABQBwaGA3gAIAODJ2YzeAApA1sARPjyNjz/YD2akACCLB5DtM2BHkpwJAWkL77hL2ZGfyUwEg
                                    LpkdFtiTPclOBYC4hHZUYF+yU3YqAOQls4MC+5KdslMBIC+ZHRTYl+yUnQoAeYkcygXztzPzl58K
                                    AHmJ7LtJ2Ju5y04FgLxEdkhgb2YuPxUA8hLZIYG9yU7ZqQCQl8j5/TBjuzNj+akAkJfEjgjsznzl
                                    pwJAXhI7IrA7+Sk/FQDyktgRgd3JT/mpAJCXxI4I7E5+yk8FgLwkdkRgd/JTfioAmeUdib9GgWeW
                                    9meW8rOBM1UKwEwugt+X7TtI2GG3/MycnSW8UQDiLX6S2PGAHcpO2akAxFn6KPwwuwag42GH/Jef
                                    bd3JXgBmgwVPEjsesEPZ4jMqAH0XO0nseMAO5YlboQDsXerwaIWgudmfuclPBcAiu3x+QWhu9mdu
                                    srOJRxkLgAV6xNHmqADYndwwg3Q+KQC5g8AsHBEFwO7khVm0KACTvGbiiMDuZIUSoAA4dubiiCgA
                                    dicjzKV4ASDw2fkIRrOyO7OSnYXn07kADI9cODoidmdOZtZ1Rl0LwPDQhePimSkB9iYXzEkBsBiz
                                    ckhgbzLBrBQASzGvDvNSAOxMFpiXAmAhZua7SdiXLDCz2DNTAEhsZmZlX2ZlVgoAgUnccnYcsy9z
                                    4nY7xxQAEpudWdmTWXFaAbAEEgtLs7Ins+J0h/kpACQ2P67Zk1nxWQGwABK3naH/vNSOzIrLCoAG
                                    S2LfMZmV/ZgVl2vfoMgFgMAk9h0m7Mabd4cUABILA0eGw3bjzbtDCgCBzdKh4a+dePNmqQAQ2CwD
                                    HhsO2oc3b5YKgKGXCFHhaWZ24b1zUAEwdBKblbnZg7dungqAoZPYvMzO/L1181QADN08zYuL5u+t
                                    m6cCYOjm6Qjx0dy9dfNUAEhsni0PESfN3Fs3TwWAxObpIMGsvXXzVABIbJ6djhI3zdlbN08FgMSp
                                    wtXvBXeczNd7N08FwNAFgvmZqdl67+apABg6gc3QbM3UmzdLBcDQzdIczdcsvXlzVAAMXhiYoxmb
                                    ozevACgABm+OjlfDWZudd2+OCoAWS2AzbTZvM/Puu84x7Aw7FIDuEpth3oNWYe7m5N2boQJgAeZn
                                    vs3mbz6+e/W+FQALMD/zbbILM/H+zU8BsASzM+NGR88cvH+zSzY7BYDAZpf3+EXYTefPLgPMTgEg
                                    MYHxFeEhDZ8VcsDNUQB6S2xmfUvA6v1V/EycNHelKUkBIPHdwBa2+Q9mJfgoD9waBYDEBFYCHH/I
                                    BHemegEgMYHtw+GHXHBjFAASm48S4PhDPphPlwJAYrOxG8cf8sFsFAAim4s9OfyQEebSpQAQ2Tzs
                                    SQmArDAPBaC9yB60o68MQGa4I20KgOXtPSzC1tFXBvhZeS9moACkXaLj7/CDqzLEZ29bAE4E7vCZ
                                    4egrA7yVnVUdzFwAOi31xJKEqMOvCHBYfjbyTgGIveDqn49v4LP89PkUgBShPHwmQQlFgNfys4Jj
                                    FQrArYAePoeAhCLAcdmpAPQO65HwaxaMDr8igMw5NLmkAAhtYcgj8J73PGpcAEgsBLmzbufm4Q2g
                                    uDvVCgCJBV9HX4bZeQ92yhcFgMTCrq4nflS1d2F/PFEASEzeBm4M8zZvO+OGAkBk8tb3YdiBHdgT
                                    HxQAAhO5hwv2Yi/2IjsVAPKSuYkPvsu0JzuQnQoAccncxAtH397MW34qAMQlswMCezRb2akAkJfM
                                    Fd1w+O3ULGWnAkBeIjfyw+G3X/OTnwoAcYncyBGH367NC6kcyVIAyEvkqI44/PZuPkjpSPQCQF4y
                                    OwDggeyUnc0KAIGJHNERh18R8C5QIjciFgDykjmiJw6/IuBNoFSORCsAXX69qF+jKtzBE9kpOxWA
                                    L78tzDxizsbhVwS8CflZNl8iFAC/GcycBDm4IxPMqVkB8Ms/zC7a53X4FQHvQXa2mN3NAuBnfJul
                                    4w8lwHuXnZdmeaMA+JneZuv4QwnwxuXn5dmeLgB+jnePWY9En8HhVwS8B++k5Z06WQDIqwg4/lAC
                                    ZCcvgsz9VAHw07n6yjyCfr38QAbf/Ijjvvm5fQcnCoDjT+QR7GvkBzJ4Jztl59Z97C4AfmIbmV/d
                                    jeMPJUB2ys4Du9lZAPzQFiK/uifHH0qA48+TQzvaVQAcfyK/ui/HH0qA7OTJwX3tKAD+3jaRX93b
                                    5AkavosR7B2i2d1bXQDIS+R39jd5goZvYgR4e2h8/1YWAPIS+Z1dOv7wpwDyky8XdpmpAJC3Zpvl
                                    C7wH74EviQuA409kYQdvwVtAoru4ogA4/kQWePAWvAUku4+fFgD/39tEFnjwFrwFJCwBUQsAeQUf
                                    Z+AteAucCVoAHH8SCzx4C94Ckt7NdwuA409igQd4C0h8P98pAI4/ogQfZ+AteAucedODKAWAvCTm
                                    DbwD74A3gQuA7/4RJfw4A+/AO+DMB068UgAcf0QJP87AO/AOOPOhG7cLAIGJzBl4B94BZwIXAMcf
                                    gg/wDlCoBNwqAOQlMW/gHXgHuHhnnykAjj8ihB9v4B14B7xZ6IsCgCzhxxt4A+DNwQLg+CO8xIB3
                                    AN687s1PBYC8EHyAd4Ci7igAEHqA9wAFYNsXQFri8gbehDeBQN78qQAQFr7bAbwLFC4BCgB8pwN4
                                    G1AAiAohB3gb6OCOAgABB3gjUAAICuEGeCPo4I4CAMEGeCtQAJb9S4hJTu4A3griufNtASAmBBqQ
                                    MMjBm3fc2VEASElK7gDeDIKXx18FgJDw3Qzg3aBReVxdAMhIRu4A3g4SlEcFAL6LAbwfKABEhAAD
                                    vB90KQAkxE0JuQNvyBvCBXcUAPjuBfCOoAAQEIIL8I6gAJAPQgvwnlDSGwUAAgvwnqAAEA8CC/Ce
                                    oAAQD/sCizOANwUFAL5bAbwr7woKAAQV4F15V1AAIKgA78q7ggKA/EHFF8DbQpECQDzCcQXwvpDI
                                    FQUAAgrwvqAAEA/bpeMI4I3hflFcXgDIRzx+AN4Ygh//XwVg+f9RApKPG4A3hrjH/7+e7CoARCQf
                                    JwDvDPEO/28FYOe/BBBMwN2wB37LYQUAjj+gBEABABQAQAFAtwJAPCgAgAKAJjk8vvlbgOSDAgAo
                                    ACiewQoAFABAAYACQEAoAIACgA75O374QYAkhOMPKAEomr/jwU8CJiEUAEABQMHsHU/8KgAiQgEA
                                    FAAUy93x5O8CIiMUAEABQKHMHS/8MkBCQgEAFAAUydvx4m8DJiUUAEABQIGsfbUAkBMKAKAAoEDG
                                    vlsACAoFAFAAkDhfPykAZIUCACgASJqpqwoAcaEAAHIUiXJ0RwGAMFIAAG8O0duEAgBhBHhzUAAA
                                    YQR4c1AAAGEEeHNQACCMhBHgzUEBgDASRoA3BwUAwkgYAd4cFAAII2EEeHNQACCMAHhzUAAgjAB4
                                    c1AAIIwAeHNQACCMAG/Om4MCAGEEeHPeHBQACCPAm/PmoABAGAHenDcHBQDCCPDmvDkoABBGgDcH
                                    KAAQRoA3BygAOBdGAgnw3qAAQCAB8N6gAKBLKAkkwFuDAgDflQDwzqAAQDAB8M6gAEAwAd6ZdwYF
                                    AHWCSTgB3hgUAAgoAN4WFAAIKcDb8ragAKB0SAkqwLuCAgBhBXhP3hMUAHQKLKEFb8lbggIAwQV4
                                    Q94QFAB0Ci8BBu/H+4ECgMYhJsjgzXgzUADQNMyEGrwVbwUKAJoHm3CD9+F9QAFA04ATfPAOvAMo
                                    ABB+ABx/KABQAgDHH1AAoAQAjj+gAEABABQAQAGAEgA4/oACACUAcPyhAABKAOD4QwEAlADA4YcC
                                    ACgCgOMPBQBQAgDHHwoAoAgADj8UAEAJABx/KACAIgA4/FAAAEUAcPihAADKABx9QAEAlAE4+sB2
                                    /iPAAL/UpMbDpvuMAAAAAElFTkSuQmCC" transform="matrix(1 0 0 1 0.186 0.3488)">
                                    </image>
                                    </svg>
    
                                    <div class="txt ">Customers</div>
                                </div>
                            </div>
                        </div>
                        <div class="homerow d-flex flex-column">
                            <div class="txthead d-flex flex-row">
                                Settings
                            </div>
                            <!-- <div class="third-row d-flex flex-row flex-wrap">
                                <div class="left_card left1 d-flex flex-column justify-content-center align-items-center" @click="checkTablePermission('view languages', 'languages')">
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
                                    RD0ieG1wLmlpZDozNkIwM0Y1NjBEN0IxMUVEQTk2NUMwOTBCOTkxRTg4QyIgeG1wTU06RG9jdW1l
                                    bnRJRD0ieG1wLmRpZDozNkIwM0Y1NzBEN0IxMUVEQTk2NUMwOTBCOTkxRTg4QyI+IDx4bXBNTTpE
                                    ZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjM2QjAzRjU0MEQ3QjExRURBOTY1
                                    QzA5MEI5OTFFODhDIiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjM2QjAzRjU1MEQ3QjExRURB
                                    OTY1QzA5MEI5OTFFODhDIi8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBt
                                    ZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+qyOGLAAADpdJREFUeNrs3ctyG7sSRUG2o///l+GJPZEd
                                    pkwSQKF25uhG3POQmgRqAaJ1rjHGAwDI8sMjAAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAAB
                                    AAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAACAAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAAAC
                                    AAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAAACAAAEAAAgAAAAAQAACAAAQAAAAAIAABAAAIAAAAAE
                                    AAAgAAAAAQAACAAAQAAAAAIAABAAAIAAAAAEAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAAI
                                    AABAAAAAAgAAmOP2CB7DI4CPujwCEAAGPlhjggAEgKEPgkAQgAAw9CE5CIQACACDH4QAIAAMfkgM
                                    ATEAC3X4Y4DD8AchD+TcANgooHcEuA0ANwCGP4SGgLUOAsCGAOE3AkBoANgEQAQAYQFg8QNuACEo
                                    ACx4wIEAwgLAIgfsDxAWABY3YJ+AsACwqAH7BYQFgMUM2DcgLAAsYsD+AWEBYPEC9hEIvQEAEAEQ
                                    FAAWLACEBYDhD9hXYIPbIv2D/wQpnL+Wh7UMdQPA0Id+66dSDIgAKBgAFTYJGwPkxADwxY7PAOze
                                    FC7DH2LWmgiBYjcATvyQt/YMYwi+Adi1ARj+kBvhwgMKBIDhDyJgx5oUAbAxAFYvQD/rB2EOhN0A
                                    2FzAOgUKBMDK079NBUTA7n0IBIATBWDdggCwiQA7169bAFgYABYcIOLBDYCNAwC6B8CK07/hD24B
                                    qu1L4AYAQNSDALBRAIAAANgS934MgAA4eIE5/QOAGwDALQDQPQBsDADgBgDgv/kcAAIAoCi3fXBY
                                    AMwsaxsCALgBAAAEANCNWz8QAABAYgA4CQCAGwAAQAAAAAIAAPi72yOgsGe/T8JnQgAEAEGD/+tf
                                    JwQA/pMfAVBt8I8X/z4ABACNT/0iAEAAYPiLAAABACIAQABgYAMgAAAAAUDj079bBQABAAAIAFK4
                                    BQAQABjQAAgARAaAAACDGUAAgNgAEABgIAMIABAdAAIADGIAAQAACAAodPp3+wAgAABAAEAKtwAA
                                    AgCDF0AAgBgBEABg4AIIABAlAAIADFoAAQDiBEAAgAELIABApAAIAAxWAAQAACAAYDm3FYAAAAMV
                                    QACAaAEQAGCQAggAEC8AAgAD1CMAEAAgYgAEAAbn2y6PGUAAkGlFBLgFAAQAOP0DCABIuQUAEAAQ
                                    OPD9GAAQAFBwULoFABAAOP27BQAQABiQAAgA2p7+/ZFAAAGA0z8AAoAUbgEABACNTv8+5Q8gAMAt
                                    AIAAwOkfAAEAogFAAGCQz+LHAIAAIFL1AegWAEAA4PTvFgBAAGDwASAAaHv690cCAQQABh4AAoAU
                                    bgEABAAHDDqf3gcQAOAWAEAA4PQPgAAAcQEgADCgd/NjAEAA0EqXweYWAEAAYDCLJQABgIEGEOz2
                                    CGh++r8WRM147LvVEGyeHzX3HgGAzRCvCxReR7FhIABIKf/TbgEMfdgTBjFBIABYOXBcwRn6cNI6
                                    bL1nCQDcAuy9BTD0QQwIAJz+PXOg+Jpts5cJAAw8zwEIDAG/BwADac3zHJ41tFvrR69pAQAiCwhc
                                    3wIA5m0ITv3gNkAAoFw9W8C6FwAA4DZAAKBUAeyxAgAARIAAwOkfwH4rAABABAgAnP4B7L0CAABE
                                    gAAAABEgALzxALAXCwAAyIwAAeDNBkCg2yOAdi6PAAeeY77ObetVAFgMGPKQtD6q7YfbIkAAgKEP
                                    qeso+nAkAJz+MfQhfX3t3ie33AL4ECDU3ZgMf8hZb8sjRAA4/ePUDwSGtx8BYFjViSeDH2rta6v3
                                    gaU/CnAD4PRvYAkpIHBdCgDYf/o3/EEELN9/BACGlucIBK5TAeAEy75nZ/iDCNi2DwkADC7PEAhc
                                    twLACZb1z87wBxGwfT8SAOAEAQSuYwHgBGuAeXZAIAEAADWDfurBRAA4wTrB9tksAOtaAAAAAgAn
                                    2H8Znh2Qtr4FgAEGQOD+LgBwgvXsgMB1LgDUIQCBBADpJ9jh2QECAMMLgIjgFwAAEHjYEwDeEK2K
                                    FoDvuT0CEE9MC3LvAwQATv8QuBaHNUVVfgQA8NrgHy/8PfR2VOQJAJz+Yd0gFwEIAGwgELr+rGEE
                                    AE7/ICRAAGDTgKT1Zz0jAHD6B0AA4LQA1h8IAABAADCL638AAQAACACc/gEQAACAAODsU7rTP4AA
                                    KM8fxQEANwA4/QMgAAxsABAAIkBMACAARIDhD8DkAJg5YHwQ8L1nbPgD4AYgKAIuwx+A326PIPYm
                                    AAA3AMfxYwAACAwAAKBoAMy+mnYLAABuAACAlABwCwAABQPAJ9QBwA2AWwAAEAAiAADaBsCqHwOI
                                    AAD4pm6/CXA8fO4ATlinnP0s7LNuAEq+WWwuUHfYWZ9eS8ICQFWDYYHXltAAuDa8MQExjteZoBsA
                                    b0qw/vB6ExwA3pRg3QEFAmDXJ0f9nApA+LH5BuDa/Ob0BgVDAARA8AZlkwIQgAIg6BbgbyHgDQtA
                                    lJ2/CfAqNnhH4VABgDYBcIJPBcoV8n0CcIjdnwFIOWFX/TGDH38ACAAREDZwDX4AASACwoav4Q/Y
                                    zwWAN03YEDb8sZaBcr8HwMZh+AMQGABpEWAg4xYArzsCwJtIbACGP9kB4M1k+GMg4LUmNAC8qQx/
                                    DAa8xoQGgDcX9BgQ1rHhTzH3QW8yJ1mnfwwL5q9vr5MbAKcImwNgfSMAnCJsDgAIALcBACAAhIDT
                                    PwACQAgY/sCheykCQAgACH0EgBCwKQDQxt38+7tCBqThD4AACIsBwx8AAfBCDBikgOD3+SkBEOza
                                    uPBOOf133CCEHxDph0dgcDkdAAgADH/DH6x7BAAA0JHPADgFOP2Ttja8pz0T3AAY/jYFAtfGeJx3
                                    ne76HwFggwM+NMytKQQAOP0TGsUj5Pu01hEATv82BHATAALA5mT4Y134PhEAWPxgrUUR/AIAbAYY
                                    1r5PBACJi9/wx5oDAYDhDzTfA6x7AQCAWwAEAE7/gNM/AgDDH6xDEAAY/mA9ig8EAMByXeN1eH4I
                                    AKcNGwDk3gKAALDJGP4Qsj6d/hEAWPwQ9l5204AAADCgRRMCAIsfqrynx2H/XBAAGP5QdFgPewAC
                                    ACBrsDn5IwBsNL5uOOg9Por8M+wBCAAsfDjo9G74IwCw8OHg97srfAQAgJsAp38EgFOGrxOS3vfj
                                    w38dCAAMf2gSAcM+gACwwVj00NMw/BEAAJkhPL78b9f+CAAbjOqHoAgY9gEEgA3GogfrwveLALDg
                                    LHrAPoAAsPAA6xMEgE3mhX+nzQ1EgH0AARC0CC14sGbsBQiAsMVowYO1Yy/gbbdHMG1RDosdMPwR
                                    ANkLdFjoUGZdjgbfAwiAQxfssLBBBIAAEASACLB3sJQPAQJC3NeLAAAQAb5OBABAXyf9F/t8ZoGP
                                    8xkAIHHwn/51uxFAAAAEnp7FAAIAIGTof/d7FQQIAMCw9zxEAQIAMNA90+fEggAAMOy9JqJAAAAY
                                    /OmvlxBoxO8BAAx/vHYCAMAAwWsoAAAMDryWAgAARIAAADAsQAAAAAIAgO7c7AgAAH65Hv68PAIA
                                    IHbwiwBK85sAAd4f/M/+P1flCACAgMEvBBAAAMGD/19/rxhAAAA0HvqdbwV8zkEAADwdFOPQr3vl
                                    v8OtAAIAIPBUe9KtgNO/AAA4/hbgKvz1uBVAAAAiIPAE+/XrHJ4dAgAQAXkDa3cQGP4CAODtITIm
                                    /rPTnuXsKDD4nzvqxzUCADgtBAyizzyj4Xm7AQDmnARsnIa6Z05Z/mNAACAAAIBiptzWCAAAeN9x
                                    v69BAKCsbQhAIAEAAAIAcAsAJKxzAQAAdU37MaUAAKcDIHB9CwDwC1GAQAIAnBKAwHUtAACg5vCf
                                    ejspAGDBQnMLALgBAKcGwDoWAGDzAKzfP0y/lRQAsHDBiQAw/N0AACIArNdthxEBAPtuAUQAGP5u
                                    AMDmAlif6w4hAgD23wKIAKg5+FuvSwEANhygRpAvPXwIAKhzC+A2AES4AAARIAQgaL0t329urzuU
                                    35gqBAl0X19xhw0BAM8XZpVNQgxAn6G/nQCAsyLgO5uYOMCQP2t/EQCAEw7nDhTv4bNeKx8ChJxN
                                    lZwAHL52BACIAHJDwNdrPxEAIAIQAb5O+4gAABGACPD1Re8fAgBEACKAwH1DAIAIQAT4mgL3CwEA
                                    IgARQOA+IQBABCACCNwfBACIAEQAgfuCAAARgAjg83tB+f1AAEDgwgcR4CAgAMBtACKAwHUvAMBm
                                    ACLg/bV+3HoXAGBjABEQGPoCAIQAiIDANS0AwKYBIiBwDQsAsImACAhcs7fXFLZvKjZdqkbAZX32
                                    JQBADIAICBn6AgDEAIiAsIEvAKDPBiUMEAEGvQAAYUDIIBYB1sZH+FMAAKLvhABBAACIABGAAAAQ
                                    ASIAAQAgAkQAAgBABIgABACACBABCAAAESACBAAAIkAECAAARIAIEAAAiAARIAAAEAEiQAAAIAJE
                                    gAAAQASIAAEAgAhAAAAgAhAAAIgABAAAIgABAIAIQAAAIAIQAACIAAQAACdFAAIAABGAAABABCAA
                                    ABABCAAARAACAAARIGIEAACGKAIAABGAAACgbwSIFgEAgKGKAABABCAAAGgXASJFAAAQNmQNfwEA
                                    gGGLAACgewQIEgEAQNjgNfwFAABhA9jwFwAAhA1iw18AABAWAYb/h9weAQAfHMzD4BcAAAgBg18A
                                    ABAYAq/EgKEvAABoFgMU4UOAACAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAAIAABA
                                    AAAAAgAAEAAAgAAAAAQAACAAAEAAAAACAAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAAACAAAQAACA
                                    AAAABAAAIAAAAAEAAAgAAEAAAIAAAAAEAAAgAAAAAQAACAAAQAAAAAIAABAAAIAAAAAEAAAgAACA
                                    GX4KMABWGCyJCJcC4QAAAABJRU5ErkJggg==" transform="matrix(1 0 0 1 0.3953 -0.3953)">
                                    </image>
                                    </svg>
                                    <div class="txt ">Language</div>
                                </div>
                                <div class="left_card left2 d-flex flex-column justify-content-center align-items-center" @click="checkTablePermission('view users log', 'logs')">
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
                                    RD0ieG1wLmlpZDozRjlEQUUwRDBEN0IxMUVEQTQ2NUU3MUU3REFDRUJDQiIgeG1wTU06RG9jdW1l
                                    bnRJRD0ieG1wLmRpZDozRjlEQUUwRTBEN0IxMUVEQTQ2NUU3MUU3REFDRUJDQiI+IDx4bXBNTTpE
                                    ZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjNGOURBRTBCMEQ3QjExRURBNDY1
                                    RTcxRTdEQUNFQkNCIiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjNGOURBRTBDMEQ3QjExRURB
                                    NDY1RTcxRTdEQUNFQkNCIi8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBt
                                    ZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+sw+WTQAAEBJJREFUeNrs3cF22zgMQNFwjv//lzGr2bTp
                                    pIlFECDuXbeNRVvCE+3GKyI+AIBZ/rEEACAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAAB
                                    AAAIAABAAAAAAgAAEAAAwFdelqClsATQ0rIECAAMfJh7LgsBBACGPgw9v0UAAgBDH0QA5PIhwDoX
                                    AsMfRD8IAIMfEAEgAAx+QASAADD4AREAAsDgB0QACAAnNOCaAQLAXT8gAkAAOHkB1xEQAE5awPUE
                                    AYCTFXBdQQDgJAVcXxAA/PHEdHICIoBWfBnQ/SekLxuBe64BvkAIAYABD4Ojw3mPABh49+/EB0QA
                                    AmDI8HeiAyKAR/kQYO3hv5zgQKGbEQSAk83gB0QAAsBJZvADIgABwI+HP4AIQAAMOrEMf0AEIAAG
                                    nVC2/AERgAAYxuAHRAACYNhJZPgDIgAB4M4fQAQgAG4+cQx/IPuaIAIQAO78AREAAiDzZDH8ARGA
                                    AABABCAA3P0DiAAEgJMZcN0QAQiAvnf/hj8gAhAAAIgABIATF0AEIABKcBIAIgABgLt/QAQgAAAQ
                                    AQiA60SjExQQASIAAQAgAkQAAgBABIgABMB1JySACEAAeIEDIsA1EgEAIAJEAAIAQASIAARA/5MP
                                    QAQgAAAQAQgAAEQAAgBABIgABACACBABCAAAESACBAAAIkAECAAARIAIEADUOLGAO2UOTRGAAABw
                                    wyICBAAAIkAECAAARIAIEAAAiAARIAAAEAEiQAAAIAJEgAAAQASIAAEAQJ/BKAIEAAB2AkSAAABA
                                    BIgAAQBA6rAUAQgAgEtVHIYiQAAAMJQIEAAAiAARIAAAeHpAxoBjFAECAAA7ASJAAADQYQCKAAEA
                                    QPJgFAEIAAC7ACIAAQCACEAAALQfiDHwmEWAAABABIgAAQAwcxdABIgAAQCACBABAgDALoAIQAAA
                                    XE8EiAABADB0CIoAESAAAOwEiAARIAAAJg1AESACBACAnQARIAIEAMCk4Rcffk+ACBAAAGOHnwgQ
                                    AQIAYCgRIAIEAMDgweerhEWAAAAYOPi6hIAIEAAAImBoCIgAAQAgAhJCIIauhQgQAABjI+CzGIhB
                                    ayECPvGyBFDy4rMsGwVem1mvw5UwpMN5JQCgw11GiIMRuwAx6DVd5XicPwIA2l4YQxBcFQE3DloR
                                    IADA0BcEXLIbIAIEABj6TR6zEBAB8Ef+FwD8eYjGJcdgqPSKAMS9AACD33GJANjDWwAw627A2wO9
                                    IkC0YQcA3Bk7brsBIADAXb8QmBQBQgABAIa/9RACIAAAuwFCAAQAuNu1PkIABAAgAoQAfMp/AwS+
                                    igDDpU8ICDjsAAB2A+wKiDfsAADvR4Bh0n9nQNAhAODwRbjjXbcImPlarB6mCAC46gK7il7sRABc
                                    wmcAMKD73JVUeV/XXRcIAODQkDwdAyIABADYBTg8JE+FgAgAAQAioMCQPLErIAJAAIAIKDQkRQAg
                                    AGBwBGSFgAgAAQAioNiQ9BvhAAEAQyMg4/jsAoAAABEgAgABACKgWgSsS48NEAAMsHPQ3B4BWccI
                                    FOW7AOg+7GPjQFsJQ/r079bfdYy+MwDsAEDanfKOQWYnABAAUHj4d4+A01aB5w4QAPDWAOkYARWG
                                    pQgAAQBj42F6BAACANoPcG8H2AUABABCokUE3PpWACAAIH0I2gk4f3x2AUAAgJ0AwxIQAJA3/OwE
                                    ODZAACAwDMrkY7OzAQIARIBhCQgAyB96dgLsAoAAAMEhAgABACJABAgbEADQdhB3+Nmea0AAgKFk
                                    FwAQACACAAQABq8IsAsACAAQAdYYEABgQAEIADgZAeIBEADQfFjGZcfzBJ8DAAEAYyIl/vLPIZZA
                                    AMBld6XxZiC4ywbKeFkCLhr+K+Gu0l0rYAcAhu4EYJ1BAIDh5PEDAgAMUQABACJAuAACAAxUAAHA
                                    eFmfqO8SAWIFEAAwbLga/oAAgE2D05AFEAAIBo8JEAAgAjwWQABAGz/9IGGFwWv4AwIABg3gZfgD
                                    AgAD+PxjWMOOGcC3AcIvgzk2//sAAgAGhIDBDwgAaBgCH98MAgMfEABwcRAAtOZDgMBPhCUAAQCG
                                    EYAAAAAEAMDnfK4CBACGAAACAL7P5wCsNSAAAAABAFTjrR8QAPDYMLA1vZ81BgEAAAgAcIdqbQEB
                                    AN/kPWHPNSAAAHf/gAAAwwpAAHCtJ7eGRcD9zzEgAICNoui/BQgAMGw8L4AAoDNbxHMiQAiAAAB3
                                    m54fQABgF8CQufn58PyAAAAQASAAwC6ACAAEABgw1waZ5wgEAKQOHQOmRwR4nkAAgAgYGAGeJxAA
                                    GDiGiwgABAAGjuEiAgABAIbL0Qjw4UAQAND2jtNw6bEb4HkCAYBBs2W4GDA9IsDzBAIA3GUOjADP
                                    EwgADBnDRQQAAgBD5tnhYsCIALjWyxLQeMhkXPzjwFDbPRhX0vPzkfgcLacE2AHAnebkHYG/eZyZ
                                    x+LDgSAAoH0EVB40P3lcceFzJAJAAEDKwI3mj0EEgAAAuwANYqBCeIgAuIAPAXJTBFS46MeDgy8S
                                    H/NKfJ6yjs2HA0EAMGwnoNrdX5cPD67k50oEwEHeAuDmEKB2qPgfAiAAQASIgOuODQQAiAARIAJA
                                    AIAIEAEiAAQApAwXIeB5EgEgALAbQOEhKQJAAIDdABGw/fiEAAIAhAADI8BuAAIAhoYAIkAEIADA
                                    bgAiAAQATAwBMVAzAnw4EAQA2BUY/LxkRYAQQACAEGgVA7sfcxQ4viwiAAEAlI6B7McmAqA5XwcM
                                    zwygqr86d+fX7p7+qt2VuO6+VhgBAHxrIMemf7fKoKwQAVkBJgIQAEDqAK9+t1xhMGbtBogAruEz
                                    ACBGnhqMU2LL/xBAAAAiYPDxiQAEAEChgSgCQAAAyQNSBIAAAETA8WP064NBAAADIyBzN8CHAxEA
                                    gAgYGgF2AxAAgAgYfJwiAAEAjB6OMeQ4RQACAEAEiAAEAGAXoGoE+B8CCACAgRGQvRsAAgAQAcMi
                                    wC4AAgAQASIABAAwMwIcLwgAYOBQjGHHaxcAAQDQIALsBiAAALsAQ++I18BjRgAAiAA7AQgAABFg
                                    FwABAIgAEQACABABjhsEAMCVuwBPR4C3ARAAgLvhoREAAgAQAe6OQQAAIsCHAkEAACIAEACAO2JA
                                    AABXR4BdABAAwFAVI2BdelwIAIAyuwCGJQgAQAQAAgAQAWeIEQQAgJ2AcmsEAgAw4AABANwRAbbg
                                    QQAAQ8WwnwsCALALYBiDAABEgLt/EACACBi9FiAAAIPP3T8IAODuCNg5oA1/BADAsAiIJscOAgAY
                                    LR4c2u78EQAAze6E482/a/hzrZclAApEQNZ79+sbf7Zr9IAAAETAgQEPLXgLAKgUAY4RBAAgAhwb
                                    CAAAQAAA7pQdEwgAwMB0LCAAAIPTMYAAAAxQjx0EAGCQeswIAAAD1fBHAAAYrIY/AgDAgDX8uZDv
                                    AgC6RkAUezwgAAAGhIDBjwAAGBQCBj8CAGBQCBj8CACABiHw8WYQGPgIAICLggD48N8AAUAAAAAC
                                    AAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAAACAAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAIAAAAAE
                                    AAAgAAAAAQAACAAAQAAAAAIAABAAAIAAAAAEAAAgAAAAAQAACAAAQAAAAAIAABAAAIAAAAABAAAI
                                    AABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAAIAABAAAAAAgAAeMjLErwtLAEAdgAAAAEAAAgAAEAA
                                    AAACAAAQAACAAAAABAAAIAAAAAEAAAgAAEAAAIAAAAAEAAAgAACA67wswduWJQA4IiyBHQAAQAAA
                                    AAIAABAAACAAAAABAAAIAABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAAIAABgo5clINlX39+9LNHj
                                    a2qtrR8IAMpfZMPFdevQ+tO/sayf9UMAQIWLbbiobhtcU4dZJP3bXre04DMA0Gd4ReLPMvytHwIA
                                    jl0MXUhzB3+Fn3vT+oEAANoOkbB+IACAmXffYf0ECAIAmDk0urwlYOiCAADDf9hjNPxBAIDhP+yx
                                    Gv4gAAAAAQDuqG9/zO7+QQCAQTrssRv+IADAAB12DIY/CACAcnwnAAIAuPru1a/aNfwRAMCw4X/i
                                    mAx/eICvA4a7fDV8vG++d/0MfwQAkDqA1zf/XGw6tjVk/aA9bwHA/XetBpm1AAEAl939r0N/N/sO
                                    veL6gQAA2t65LusHAgCYObyW9QMBAOzx5Pb1juG1ih5rl/UDAQAACACg7p36xDtjd/8gACBNOGbr
                                    BwIAqHz3uqwfCAAAQAAAQ+5el/UDAQC8Jxy79QMBAACU4NsAob516GeG9ftNXPhcIwAAODT4f/05
                                    QoDtvAUAUGP4n/6ZCAAAQAAAuPuf9rMRAACAAAAABAAAIAAAAAEAAAgAAEAAAAACAKAiv5IXAQAA
                                    CAAAuwAgAACujwAhwFV8HTDUFweGT1i/t3YD/B5/7AAAAAIAplmO3fo5dgQA8FNx6c+yfiAAAAAB
                                    AJy4swzrZ/0QAMAzlmO2fo4ZAQBUvcMM62f9EAA46QFcewUA8KYnt3R3XPii6LFaPxAAwKaBE9bP
                                    +iEAgFlDLKyf9UMAAHvt2NqNQ3838xitHwgA4KFB5M7V+iEAgOa7AP8NpHjwz1W9e7V+8BBfBwzu
                                    ZrF+CADeuGio9zsuyFl3sbcNmpX8s6yf6wJv8hYA/H5hybi43HTBX0N+pmNBAIA7DAABoL5h7mtv
                                    WT/XH2svANwx4jmddRFaHoMB5ForAIBZg2B5LIY/AgAAEACj78BsTTHhjnB5TO7+DwnPgQAAEeAx
                                    Wj94g18EtKdQneS8OyCi6OOyfgZ/97t/7AA4QfF6vPjcsH54PgSAUsWFaujF0vq5pvI/vAVAxgUw
                                    Gj/2Ko8hBh679QM7AC1PWsXK06/N1fA8sH5UupZ6buwApL5wveB67gKs4o8rhhyv9XMNZdfJEGF9
                                    E150Lg59Tug1aE29Lq2f67AdADBgran1g0l8BiDngmCbBcDdvwDwggbAtVIATNkF8MIGyL9GuvsX
                                    AOoWwLURAXC2HL3QAfZfE939CwC1C+BaiACoU5DhxQ8MHvw7r3/u/gVAixeSCADc9Rv+AsAJAeBa
                                    hwCYsgvw34nh5ABuHfwZ1zd3/wKg9QtLCAAGv+EvAIZGgBAADH7DfxtfBvTzF1okn0he5ECHoX/7
                                    jZkA4Nh33IcXPjB84LsGCgD+4gR0cgCdBzwCwC6AExjADY4AqPcCNGgBDP42/C8AL0gA11oBgBcm
                                    gGusAMALFMC1VQDghQrgmnoHHwLc/4L14UAAg98OgBcwAK6ddgDsBgBg8AsAIQBg8CMAhACAwY8A
                                    EAIABj8CQAgAGPwIgOtODDEAGPoIADEAYOgjAKafSIIAMPARAE40APgevwkQAAQAACAAAAABAAAI
                                    AABAAAAAAgAAEAAAgAAAAAQAACAAAAABAAAIAABAAAAAAgAA+NK/AgwA8Ub7ZmXn2pIAAAAASUVO
                                    RK5CYII=" transform="matrix(1 0 0 1 0.1395 -0.2326)">
                                    </image>
                                    </svg>
                                    <div class="txt ">Logs</div>
                                </div>
                                <div class="left_card left3 d-flex flex-column justify-content-center align-items-center" @click="$router.push('/colorchange')">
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
                                    RD0ieG1wLmlpZDoxMTE3M0M4RTBEN0MxMUVEOTk0NDlFRTdCODEwRjY4MSIgeG1wTU06RG9jdW1l
                                    bnRJRD0ieG1wLmRpZDoxMTE3M0M4RjBEN0MxMUVEOTk0NDlFRTdCODEwRjY4MSI+IDx4bXBNTTpE
                                    ZXJpdmVkRnJvbSBzdFJlZjppbnN0YW5jZUlEPSJ4bXAuaWlkOjExMTczQzhDMEQ3QzExRUQ5OTQ0
                                    OUVFN0I4MTBGNjgxIiBzdFJlZjpkb2N1bWVudElEPSJ4bXAuZGlkOjExMTczQzhEMEQ3QzExRUQ5
                                    OTQ0OUVFN0I4MTBGNjgxIi8+IDwvcmRmOkRlc2NyaXB0aW9uPiA8L3JkZjpSREY+IDwveDp4bXBt
                                    ZXRhPiA8P3hwYWNrZXQgZW5kPSJyIj8+4Xd2qAAAGk5JREFUeNrs3dlyXLkRRdGCgv//y/CTHW61
                                    KNaAIYe1I/xkNYkLJPJsoAaOOecDAAD04pcpAACAAAAAAAIAAAAIAAAAKMGXKQBQhFfe0TxMFyoz
                                    xs8lTgAAdAn97/47MoCWeAkAQLfw3/VzAAIAAEnCnwSAAABA0/AnASAAANA0/EkACAAANA1/EgAC
                                    AABNw58EgAAAQNPwBwgAADQOf+IBAgAAAhggAADQJfxJCAgAAAhdgAAAgPAHCAAAlA1/UgICAABC
                                    FiAAABA9/P2pX4AAABD+AAgAgC7hP4KPFSAAAIS/kz9AAAAIf+EPEAAAwv/t8CcGAAEA4OQPgAAA
                                    EP73nwEgAACEv5M/QAAACP9V4U8WAAIAwMkfIAAAIPwBAgAAwv/CswEEAIDwd/IHCAAA4T+C/RyA
                                    AABAs5O/lwFAAADg4dofIAAAhH+T8HcLAAIAQPgnC/+R4PkBAgBA+AMgAACEf5e5AAgAAOEf+HeR
                                    ABAAAMK/ycmfBIAAABD+ScN/JJojgAAAEP5uAgACAED4RxsDCQABACD8m5z8SQAIAAABliz8x8Y5
                                    JAIgAACEf+CT/9g8n0QABACA8G88t0QAYfgyBQCE///GOC/Ms68+BgEAIPybSAAhAAEAIPxJwI/r
                                    QQqwHO8BAIS/8I8/9vnwHgIQAADCv6UEkAEQAAChw78SI8E6WksQAABhwr9SKI0ka0oEQAAAOPk3
                                    lAAiAAIAQPg3lgBrDQIAQCA0lwDrDgIACH/SsVAC3AaAAADQ/N0GqAMQAACafjcJGOoBBACAZk8E
                                    1AUIAID2Tb5b4IwEMkACQAAA4Y+mMqBO4K8BAsIfh2Qg2lrNh78ySAAACH9cFYJba0gCGuMlAED4
                                    vxpU5GTfXGd4DwEIAADhjwNCkLmGQAAACH8EFgESQAAACP9/hY2XAXrdCIAAABD+aCQCJI0AABD+
                                    SCICJAAEABD+W8PEywB9JAAEAIDwR0MJIGoEAIDwT/UsJAAgAIDw3xAaI8EzkQCAAADCX1iApIEA
                                    ABpwpPAXMMQOBABAovAfSZ6TBFgfEABA+DsdAiAAgPCP9LOcMskeCAAg/JuGAQkACAAg/JOEvy+f
                                    cQsAAgDAyZ8EqE8QAABdwt8fowEIAICmJ38SEBsvA4AAAMLfHAEgAIDwj/97SQAZAwEANNLgJ38S
                                    ABAAAM3C/8TcEQGAAADCP2j4j8TzWBlvBAQBAIR/CQkgArXqGAQA0DSLnOpG8rkFWvBlCoB0gZTh
                                    SnccmJP5cL0NuAEALga/8HcT0GEtzDUBAHCpIWY87TqhAwQAEP5Ng9SnAwACAAj/pqdoNwFqHwQA
                                    0ACbBicJqDH/JIAAAMJfYHomgAAAwl9Qejb7AQQA0OwEJAkoPe8kgAAAwh9vh9FY9HNgf+BFfBMg
                                    EK+5dfuGu/GIGSTzybF3n2/fyOgGABD+TlbHbwPG5fl3AjYPBADQzDTVRSKQJfz//9/PwvOsXgkA
                                    IPyNJ8RtwKr3DqyebwFoDlLhPQBA/ObV9TXWkbiGOv/Fxpl4/dwAAMLf+NBivcbmOVC3BADQrElA
                                    u/m1Xv8UAfNBAAChKlTUV5NbADJAAIB2zXkkHTdIwA0ZIAUEACgV/iQgF93XawTZl4SAAAAlTv4k
                                    ACRgjRCAAABpwp8EgASQAQIANA1/EpCLkbwOq0vA7zIAAgCEDn8SQAJIABEgAEDT8CcBJIAEEAEC
                                    ADQN/+4SkO0d3uOxPwBJAAkmAECT8O8oAd8FfhYZIAH5JIAIEAAI/9DNsIMEzGTjvXkb8DAHbgMI
                                    AFA//DtIwEw23pvrlSmsSAABAIQ/CWjZeElArtsAEkAAIPxDn3oqScBMNFYS0EMESAABgPAPGf6V
                                    JKBTox223b9EIPKckAACAOEfuslnloCODXaYx1QyQAIIAIR/6BNeRgno3FjdBDwnA1GkgAQQAAj/
                                    0E09kwRoqOvXq/qbKG8LgZolABD+oU90GSRAIyUBFYSAAADCP1wDiiwBwj9+/WQXArcABABoGf6R
                                    JWA2W4Nbz9A9pMbDH9AiAEDT8I8oAU7+qFT/BAAQ/q2b4LQOnqXpbUBboSUAEP6C5dl5tg53nsmN
                                    y/5aaTnHBADCXwN8Zr6tA7rsAQIACH8SYB08X6O5bXcLQAAg/DXAv82/dai/H+wBNwCA8NcArYNn
                                    Nb9d+DIFEP7XnmUsfK5sf0seiNp/2tSnGwAI/z3PMQ8/r48y1n9uLwOoKwIA4R88/G89d+cvMwLU
                                    FwGA8G/9/B2/zhjQjwgAbLarG3oGGWOnP2jkhApzTAAg/NNbfUUJ0JCdTkEAgOuNjAQIf7gFAAFA
                                    01MMCdCEhRMq9AkCABuLBIQLHSEHEAAgbPCSAOFvH9VFHRIAaFok4GBT1HQBAgCkCdoMAZtFApxM
                                    iZK+RQCAtqfs7jcBJAAgAECqMFg11izhSgLsLRAAQIMiAdYf5fBSCwFAsfAfSYKLBJAA4QQCAOG/
                                    oWmSABJgr8EcEwA0C38SQAIAEAA0DX8SQAJgXk/UdNk5JgDIHP4kgAR0DyeAAKBt+JMAEmAPAgQA
                                    TcOfBJAAgGQRADQNfxJAAjIyzKc5JgAQ/us2KwkgAQAIAJqFPwkgAfYmzDEBQNPwJwEkIBPDXJpj
                                    AgDhTwJIAOAmgABA+JMAEhCg9r/7nxNq31uAEvNMAFA9/EkACdg1lvmIGwIkwDwTAAh/EkAC3jz1
                                    Z197EnCmbtPOMwFAl/AnASRg5+91E6BfEgAo5sDhTwJIQPQm7oSad//PbHNNANAt/EkACYgekiQg
                                    //5PMd8EAB3DnwSQgB0/fzbe30goAgQAXcOfBJCAyKE4mj1vtb3/JxEIJwQEAJ3DnwT0loDZtC5J
                                    wN3+tPs7JQgAhD8JIAFC8McQQow+dUUICIAmIPxJQDcJmInqZyTuAfZ+cCEgAMJf+JOAThIw1aTb
                                    gIR9a8saEQDhL/xJQBcJyFz341Bf8JcZ4/fuZWtEAIS/8CcBHSRgqkkiUKiPLVkjAiD8hT8JqC4B
                                    M3Gd3PxdnUUgSz/7aH0IgPAX/iSgsgRUCv9bvzPkZ9hJwOc1TgCEv/AnAVUloGL43/7dYb/UhgQQ
                                    AAh/EkACqod/pDF0EILxyPO+AAIA4U8CSECT2m/5+XUisKb2CYDwF/4koKIEdKr9DJ9fn3pAPAiA
                                    8Bf+JIAE5B9rpo+uVflI5gg8zwRA+At/EkACjJEMHBCBlL2RAAh/4U8CSECd2s8YRtVuBdLMPwEQ
                                    /sKfBJCAerWfcdzV3icwLkrBU3NJAIS/8CcBJKBm7bsNIAUEQPgLfxJAAhrXftbbgC5fNHRNBgiA
                                    8Bf+JIAE1K/9rG9U6/T1w8dlgAAIf+FPAkhAn9rP+rIACACEPwkgAWq/oQh0+mNEx56TACgO4U8C
                                    SEDf2s/20bXqEnD0+QiA4hD+JIAEIJMMVJWA489FABSH5koCSIDXmbPJQLX1mhvWjwBA+JMAEkAC
                                    lslApH5RZb2uPQcB6F0gwp8EkAASkFkIsq/X1fETAOEPEkACSEBmIci6Xtd7OwFQICABJIAE7BIC
                                    EhB4vARAAIEEkAASsFsGSMCZcb401wSgV5EIfxJAAkhAZRGIvl6hPs1FAAQOSAAJIAGVRCDqeoX7
                                    KDcB6FEowp8EkAAS0OlAEm29Qn6PCwGw0UACSAAJ0JuahT8BqF8swl8zJAEkIHrdj8JrFfobXAkA
                                    QAJIAAmoWvs31yr817cTAKd/kAASQAJIQLPwJwA2EkgACSABelfD8CcANhBIAAkgAR1q/9Q6pfqr
                                    rQSghzVCIyQBPffu/O1/JED4EwCBAWtKAgpLwHeBn0kGMvWzmXEeCABAAkhAHQl4Jdw7SsBMtu5b
                                    JYgACAlYXxJQQwJmsvFW6G0z83MTAIAEkID8EjDV/vG5Sh3+BKCHRUIjJAG1JWAmGqueHST8CQBA
                                    AkhAbgmY6l74EwCBAGtOAnpJwFT3x+euTPgTAEAzJAE5JcC1vZM/AQBIAAloNs6p5o/PY7nwJwCA
                                    hkgCco3Tyd/JnwAAIAHNJED4nw/OsuFPAABNkQTkGGfpIHLyJwAASAAJEP4nxz47zzkBAEgACYg7
                                    Ttf+Tv4EAAAJaCYBM3GNCP8E800AABJAAuKNU/iff452L7UQANYKEkACYo1T+J/vny3fZ0EAABJA
                                    AuKMU/jbewRAkQAkoKEE6DN1niv8fBOAOngZACSABDhkmG8CAIAEkADhb74JAAAS0FEChL/5JgBN
                                    8DIASAAJ6Bj+wxgIgAImASABJMDJ33wTAAAkoJ0ECH/zTQDcAgAkoJkECH/zTQBAAkACmknAUMPm
                                    mwCABIAE9JIAJ3/zTQAUFgkACWgmAcJf+BMAkACQgGYSIPyFPwFQZCQAJKChBNjXwp8AQLMACSAB
                                    +pvwJwCar2YBEkAChL/w/9uDzSkPmha21w5RrcFmCQFh1Tf8Z6R1cwOgoQNuAtwE6GN7xXT+MNZn
                                    /g0B0Hg1C6hFEmBfP+reSh0TAQKg8ZIAkAASIPzXrsuKEN++hgRA4yUBIAEkQPivDf8Ua0gANF4S
                                    ABJAAoR/vPDf/swEQOMlASABJED4xx7flp9NADReEgASQAKEf/z5Xf47CIDGSwJAAkiA8M8xr0t/
                                    FwHQeEkASAAJEP555nPZ7yQAGi8JAAkgAcI/1zwu+d0EQOMlASABJED45+PjOSIAGi8JAAkgAcK/
                                    YU8kABovCQAJIAHCP+ecfTQWAqDxkgCQABIg/PP2wLfHRAA0XhIAEkACbu9rr/lfgABovCQAapEE
                                    3NzXWcI/ct97a2wEQOMlAVCLJODWvhb+F8dIADReEgC1SAJu7OvO1/4jwhgJgMZLAqAWScDpfZ0p
                                    /OfG8V0dKwHQeEkA1CIJOLmvu5/8wwgLAdB4SQDUIgk4ta+zhf+pdboiLgRA4yUBUIsk4MQ4fdTv
                                    3DM8NdcEQOMlAVCLJGD3ODOGf5a1cQMAEgC1SAJCjlP4B70FIAAaLwmAWiQBu8bp2j/wcxEAkACo
                                    RRKwY5yzea1EkJRJAEACoBZJwMlxOvl/Ns4jz0gAQAKgFknAynFmDv+KvWoSAJAAqEUSsHucTv7r
                                    xrr9eQkAMm8yqEUSEGecwj/uc08CgNubzS0ASECPm4CM4T+TjdcNAEgA1CIJKHuSdiO58RaAAIAE
                                    gASQgO7h3+70TwDAwKEWSYC+07T2CQBuFZ9bAJAAEhBhXJ1O/5MAgJFDLZKAiPtanzk4NwQANifU
                                    Yt8TYaRxDvV49haAAOBmoXsZACQgxt4ZhdeyUg9aOk8EAG4CoBbdBNwc51CDdyAAAEgACbg1ToeJ
                                    O0wCgAgb18sA6BIkJCDWfMykz7DsdxIAsHeoR2M8PU69IwAEAAAJ2H9SJAHCP9wcEgDYzFCT+caY
                                    9Zp+qLMwTAIAgAQYYze898gNAAASkG6MGf9IDggAAKSTgEhviBP+5HLZGL6sI4AGzXomGON3wXsj
                                    bObmZ0QACACcEkACnC7t6YZ4CQBAJwlwar0T/k7/BACahcaANBIg/FEaLwFAs0BXCZiC/8h+JvkE
                                    AJoFkPY2wH42x+XwEgCEP2A/C383AMDRRqFBAMIfbgDg1A9A+IMAoHqj0CQA4W8OCQAUOQDhj5Nr
                                    SQCgUQD2tD3dEAKAPzUJJ39A+FcO/xF8Tk/87kEAcLqgnRQA4W9uA+BjgBD+wPk9NQrsa/s5ea92
                                    AwDhD6zfT3PBvxH+OXrSPFxbyyAAGpXwB+416BlkHPZzfAmYq9eQAChY4Q/U2ovCv15P3fKzCYBC
                                    Ff7A/X01E+ztivt5bKiB6EI3CIAmJfyBWntT+Nfqs9tfovUpAEWpUQCx9ugItrer7+mxaf7mm3N4
                                    bC0JgODXKIDcEiD88/Xgcbg3/xEvAQh/jQLIu2+Ff85nvfGNq4MAaCIaBVBj/wp/z/zRsxEA4f9p
                                    UQl/4Pw+Fv74GAIg/DUJINd+Fv6ef8kzEYB6jUL4A/XCYwp/ErD6WQiAU78mAeSSAPtan1vyDARA
                                    +GsSQO99Yl/Xm5enxk4AhP+zxaRJAPXCw76uNz9Pj5kA5A5+r/cDwsPeNk9vjZUAOPVrEEC/PWRv
                                    vz5fo9r4CIDw1yCAXnvJ3q41d2+Pyd8CEP6aA3BmX80g48CaOZzZ19INgPDXHIAe4Wt/r5/Pkfn3
                                    ugEQ/JoDUP8mwP7OfyOwfA0JgPDXHIDaEmB/35nnGX3dCIDw1xyAuhJgf8cRgj/1+KvrQwD6hr/G
                                    ANSWAHs8tyB89sPHzz+eADj1A6i33+1x/IhPAQh/AMIfBADCH4DwBwGA8Acg/FES7wGoH/6aAiD8
                                    AQLg1A9A+ANeAhD+AIQ/CACEPwDhjx54CaBW+GsIgPAH3AAIfwDCH3ADUDX4NQRA+ANuAIQ/AOEP
                                    uAEQ/oi2xtZMTagbEABNQDNouLbTOqoN+x0EQAPQDHqv7bSm6sN+xy28B0D44/7azoM1BOEPEADh
                                    j2ChTALsffsdBEAD+Ecj0Az6BDEJUCP2OwiAkNAImgawlwSEP0AAgm5+4a+xuw1QI/Y8CIDNrxFY
                                    WxKgRux55GLMqb8If2ubYa9aJuEPuAGoGRDe7Cf83QQIf4AANAx/gAQIf4AABNn4wl9zN2b1Yd+D
                                    ANj4moA1Nnb1Yd+DANj4moA19gzqw74HAbDxX2gAmoDg9CzCH7iKvwbo1I/9azs31666Ev6AGwDh
                                    j8Nr/cyNzihSw2rD3gcBsOk1AGv94rrufumHBAh/gAAEaphe7xf+JwOBBAh/gAAECX8IfxIg/AEC
                                    EGTDC38NPgIkQPgDBKAYNr/1JQHCHyAAzU6DNn/t9R7JaoYECH+AABwIfptf+JMA4Q8QABsfwp8E
                                    6AEAAah88ofwJwHCHyAAwh8Fm3yVuprqQg8ACICNj7jrTAKEP0AAAgaCjd+j0Y8AtUYChD9AAAJs
                                    WJte+JMA4a8PgAA0PPlD+JMA4Q8QgEYhbtMLfxIg/PUBEIBGEuD1fpAA4S/8QQCaNVIb3umfBAh/
                                    vQCl+XKagmafqh7GxsCbCfeG8AfcAED4t2nybgKEP0AAIPybNvnuEiD8AQIA4d+WrhIg/AECALRv
                                    9N0kQPgDBABO/xp9MwkQ/gABgPDX6JtJgPAHFhPpY4DTJoXw//j5qn1EcB6YM8ANQPBm741gwl+j
                                    73UTIPyBwgIwX9zkJAC4LwG79+GJ3yH8QQASnvJIgNO/Zn//mXeE9Dy0v4U/cFEA5uX/HsKfBKwN
                                    7bngZ1SZEyAFN94EKLwh/M9KwLy0hiPY/lcPwCUBEPwQ/vUlIOqeVw/Ab/xq2AhQP/whAD07EEAA
                                    NHho+ObFMwPNBED443R9aPjmRy0AlwVA+EP4C0bPCDQTAF/iAeEvID0b0EwAhD+Ev6C89TxqAbgg
                                    ACe/zAPCHySABAIBBODU13fa5ND4zaEaABaw4ouAfHc3btWJulg/lzPhmAFcvAGwySH864jASDJO
                                    ABdvALzhD8LfjYDgB5oJgPCH8CcCgh9oJgDTRgeIgNAHegmA8IfTPxHYsc7WFwgsAMIfwh/Prsu0
                                    lkCtGwDhD+EP6wYk55WPAe46/WsSwl99AEBQARD+uFUjAIAN3HoJQPBDnQBA8BsAJzvcqBHhDwAX
                                    BUBjh/AHgKY3ABo7hD8ANBKA1c1dYxf+agQAmt0AaOzCHwCQQAB8vSdOo04A4CC7PwZ4s6nPBGN0
                                    +rcGABBGALJe785F/50wEv4A4AYgQWOfG3+ecBL+ANBCADKd/ufB39E9qLzpDwCKsetTADsDc14I
                                    JAHo9A8ApW8AIjf22yHc9TbA1T8AFL8BiHzKncYi/AEAewQganOPGLgdJED4AwABELTNJED4AwAB
                                    ELDNJMAbHgGgkQCsaPorT3g+jlgLp38AcAOAZjIj/AGgsAB0Pf1XugUQ/gBAAASpsQt/AKguAF7D
                                    7o3wBwA3AE7QngEA0IEVXwUc/bQ3hLXTPwAg5g3AriAaH/z/1W8BhD8AuAEoxXjz3/uOf+EPAG4A
                                    moR/xwAT/gCAEAKwKpBGkJ+xK2QrjwsA4AbgOk6z5gsACIAQKoOrfwBAKQEYSX6m8AcAEAAIfwAA
                                    AYDwBwAQAAQNfwAAAUBDnP4BgACg2elf+AMAAYDwBwAQAAh/AAABKBB65kH4AwABEKYAABAAge30
                                    DwAgAOWCJptMCH8AwBUBiBKYM9CzjETPLPwBgACkZ176b538AQDpBKDiX76bG/991fAHADTiK8g4
                                    xoZQm3852c7Nz5IRp38AIABvhW3kAKl0Ynb1DwD4mEjvAagQQrufQfgDAMoJAIQ/AOCwAKwIghUB
                                    lTmQdo5d+AMAyt8AZAwmYQoAaC0APp7m9A8ASCYAkUIhU0C5+gcAtL8B6BZUwh8AQAA2BFfkwBL+
                                    AIAyArAqJKpLQLbwBwBg+w3ArsAdgcaSDad/AMAxAah2jX1CQlz9AwCuCUD0wDh9G3Dq9wl/AECJ
                                    G4BdoXYqmE+KhvAHAIQQgJXhsftNbauD+vQNg/AHABzn69DvOfHngscb4Xo7KL3jHwAQTgDG4oA6
                                    IQFOwk7/AIAnOP0xQCfevXMh/AEASwRgR6CQAOEPAEhwA0AChD8AoKEAZApC4Q8AwEIB2BUynSTA
                                    Sx8AgJQ3ACTg/efb9YxO/wCA7QKQNSSrnvqFPwDgmABk/GM4wh8AgAU3ACckILMI7B6/8AcAXBGA
                                    UyGUTQSqvowBACAAV06i0YP15Pic/gEA1wXgdCBFE4HT4xH+AIBlrPhrgKv/aNAzwXszFG9IiPAH
                                    AIQTgBsScFIGbt86CH8AQFgBuCkBfwvqsejnCH8AAAEILAGRw1z4AwDCsOObAAWXOQQANBQAAfbZ
                                    vJk7AEBaARBmpAkA0FQABJs5AgA0FgAB9/d5MTcAgLICIOxIEQAgEF8Xfud/g6/rH84R/ACAVjcA
                                    glD4AwAa3wB0vA0Q/AAAAvBDQFaSAcEPACAAjW4FBD8AgAA0uRUQ+gAAAtBEBoQ+AIAAXArdefF3
                                    AwBAAIKdwueGnwkAAAFIKgYAALTnlykAAIAAAAAAAgAAACryHwEGAHR+CuWTWXapAAAAAElFTkSu
                                    QmCC" transform="matrix(1 0 0 1 0.4651 -0.3953)">
                                    </image>
                                    </svg>
                                    <div class="txt ">Theme</div>
                                </div>
                                <div class="left_card left4 d-flex flex-column justify-content-center align-items-center" @click="checkTablePermission('view drivers', 'printers')">
    <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="6 9 6 2 18 2 18 9"></polyline>
        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
        <rect x="6" y="14" width="12" height="8"></rect>
    </svg>
    <div class="txt">Printers</div>
</div>
<div class="left_card left5 d-flex flex-column justify-content-center align-items-center" @click="checkTablePermission('view drivers', 'pos_settings')">
<svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="3"></circle>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
</svg>
    <div class="txt">Pos Settings</div>
</div>
<div class="left_card left5 d-flex flex-column justify-content-center align-items-center" @click="checkTablePermission('view drivers', 'floors')">
<svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="3"></circle>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
</svg>
    <div class="txt">Floors Settings</div>
</div>
                                
                            </div> -->
                       <div class="third-row d-flex flex-row flex-wrap">
    <div class="left_card left1 d-flex flex-column justify-content-center align-items-center" 
         @click="navigateToSettings">
        <svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
        </svg>
        <div class="txt">Settings</div>
    </div>
</div>
                        </div>
                    </div>
                    <!-- <div class=""></div> -->
                    
                    
                </div>
                <div class="right extra d-flex flex-row flex-md-column" style="padding-right: 0 !important;">
                    <div class="d-flex flex-row flex-md-column">
                        <div class="right_card right2 d-flex flex-column justify-content-center align-items-center" @click="handleLogout"
                        style="cursor: pointer;">
                            <img class=""  src="../assets/power-off 1.png" alt="log out">
                            <div class="txt ">Logout</div>
                        </div>
                        <div class="right_card right3 d-flex flex-column justify-content-center align-items-center" @click="openEndSessionModal" style="cursor: pointer;">
                            <img class=""  src="../assets/ClosePOS 1.png" alt="END SESSION">
                            <div class="txt ">END SESSION</div>
                        </div>
                    </div>
                    
                </div>
            </div>
          
        </div>
    </div>
<!-- End Session Modal -->
<div v-if="showEndSessionModal" class="modal-overlay" @click.self="closeModal">
  <div class="modal-content">
    <div class="modal-header">
      <h3>End Session - Cash Count</h3>
      <button class="close-btn" @click="closeModal">×</button>
    </div>
    
    <div class="modal-body">
      <!-- Loading State -->
      <div v-if="loading" class="loading-spinner">
        Loading payment data...
      </div>
      
      <div v-else>
        <!-- Expected Totals Section -->
        <div class="expected-totals">
          <h4>Expected Totals</h4>
          <table class="totals-table">
            <tr>
              <td>Cash:</td>
              <td class="amount">{{ expectedTotals.cash.toFixed(2) }}</td>
            </tr>
            <tr>
              <td>Mobile:</td>
              <td class="amount">{{ expectedTotals.mobile.toFixed(2) }}</td>
            </tr>
            <tr>
              <td>Credit:</td>
              <td class="amount">{{ expectedTotals.credit.toFixed(2) }}</td>
            </tr>
            <tr>
              <td>Gift Card:</td>
              <td class="amount">{{ expectedTotals.giftcard.toFixed(2) }}</td>
            </tr>
            <tr>
              <td>Account:</td>
              <td class="amount">{{ expectedTotals.account.toFixed(2) }}</td>
            </tr>
            <tr class="total-row">
              <td>Total:</td>
              <td class="amount">{{ expectedTotals.total.toFixed(2) }}</td>
            </tr>
          </table>
        </div>
        
        <!-- Cash Counting Section -->
        <div class="cash-counting">
          <h4>Please Fill Currency Parts Below</h4>
          
          <table class="cash-table">
            <thead>
              <tr>
                <th>Denomination</th>
                <th>Count</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="denom in cashDenominations" :key="denom.label">
                <td>{{ denom.label }}</td>
                <td>
                  <input 
                    type="number" 
                    min="0" 
                    class="cash-input"
                    :value="cashCounts[denom.label]"
                    @input="updateCashCount(denom.label, $event)"
                  >
                </td>
                <td class="amount">
                  {{ (parseInt(denom.value) * (cashCounts[denom.label] || 0)).toFixed(2) }}
                </td>
              </tr>
            </tbody>
          </table>
          
          <div class="cash-summary">
            <div class="summary-row">
              <span>Calculated Cash Total:</span>
              <span class="amount">{{ calculatedCashTotal.toFixed(2) }}</span>
            </div>
            <div class="summary-row">
              <span>Expected Cash Total:</span>
              <span class="amount">{{ expectedTotals.cash.toFixed(2) }}</span>
            </div>
            <div class="summary-row" :class="{ 'difference-positive': differences.cash >= 0, 'difference-negative': differences.cash < 0 }">
              <span>Difference:</span>
              <span class="amount">{{ differences.cash.toFixed(2) }}</span>
            </div>
          </div>
        </div>
        
        <!-- Mobile, Credit, Gift Card, Account Section -->
        <div class="other-payments">
          <h4>Other Payment Methods</h4>
          <table class="other-table">
            <tr>
              <td>Mobile</td>
              <td class="amount">{{ expectedTotals.mobile.toFixed(2) }}</td>
              <td class="amount">0.00</td>
            </tr>
            <tr>
              <td>Credit</td>
              <td class="amount">{{ expectedTotals.credit.toFixed(2) }}</td>
              <td class="amount">0.00</td>
            </tr>
            <tr>
              <td>Gift Card</td>
              <td class="amount">{{ expectedTotals.giftcard.toFixed(2) }}</td>
              <td class="amount">0.00</td>
            </tr>
            <tr>
              <td>Account</td>
              <td class="amount">{{ expectedTotals.account.toFixed(2) }}</td>
              <td class="amount">0.00</td>
            </tr>
          </table>
        </div>
      </div>
    </div>
    
    <div class="modal-footer">
      <button class="btn-cancel btn-secondary" @click="closeModal">Cancel</button>
      <button class="btn-save" @click="endSession">Save & End Session</button>
    </div>
  </div>
</div>
</body>
</template>
<style>
/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
background-color: var(--bg-color) !important;
  border-radius: 8px;
  width: 90%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.modal-header {
  padding: 15px 20px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #f8f9fa;
  border-radius: 8px 8px 0 0;
}

.modal-header h3 {
  margin: 0;
  color: #333;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #666;
}

.modal-body {
  padding: 20px;
}

.modal-footer {
  padding: 15px 20px;
  border-top: 1px solid #eee;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

/* Table Styles */
.totals-table, .cash-table, .other-table {
  width: 100%;
  border-collapse: collapse;
}

.totals-table td, .cash-table td, .cash-table th, .other-table td {
  padding: 8px;
  border-bottom: 1px solid #eee;
}

.totals-table tr:last-child td, .cash-table tr:last-child td {
  border-bottom: none;
}

.amount {
  text-align: right;
  font-weight: 500;
}

.total-row {
  font-weight: bold;
  border-top: 2px solid #ddd;
}

/* Cash Counting */
.cash-counting, .expected-totals, .other-payments {
  margin-bottom: 30px;
}

.cash-counting h4, .expected-totals h4, .other-payments h4 {
  margin-top: 0;
  margin-bottom: 15px;
  border-bottom: 2px solid #eee;
  padding-bottom: 5px;
}

.cash-input {
  width: 80px;
  padding: 5px;
  border: 1px solid #ddd;
  border-radius: 4px;
  text-align: right;
}
.input{
    color: initial;
}
.cash-summary {
  margin-top: 15px;
  padding: 10px;
  border-radius: 4px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 5px 0;
}

.difference-positive {
  color: #28a745;
  font-weight: bold;
}

.difference-negative {
  color: #dc3545;
  font-weight: bold;
}

/* Buttons */
.btn-cancel {
  padding: 8px 16px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
}

.btn-save {
  padding: 8px 16px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-save:hover {
  background-color: #0056b3;
}

.loading-spinner {
  text-align: center;
  padding: 30px;
  color: #666;
}

/* Responsive */
@media (max-width: 768px) {
  .modal-content {
    width: 95%;
    margin: 10px;
  }
  
  .cash-input {
    width: 60px;
  }
}
</style>
<script>
import axios from 'axios';

export default {
  // ... (existing component options) ...
data() {
  return {
    branch: localStorage.getItem('branchName'),
    showEndSessionModal: false,
    shiftPayments: [],
    cashCounts: {
      50000: 0,
      20000: 0,
      10000: 0,
      5000: 0,
      2000: 0,
      1000: 0,
      500: 0,
      200: 0,
      100: 0
    },
    calculatedCashTotal: 0,
    expectedTotals: {
      cash: 0,
      mobile: 0,
      credit: 0,
      giftcard: 0,
      account: 0,
      total: 0
    },
    differences: {
      cash: 0
    },
    loading: false,
    user: JSON.parse(localStorage.getItem('userData') || '{}')
  };
},
computed: {
  cashDenominations() {
    return [
      { label: '50000', value: 50000 },
      { label: '20000', value: 20000 },
      { label: '10000', value: 10000 },
      { label: '5000', value: 5000 },
      { label: '2000', value: 2000 },
      { label: '1000', value: 1000 },
      { label: '500', value: 500 },
      { label: '200', value: 200 },
      { label: '100', value: 100 }
    ];
  },
  differenceStatus() {
    if (this.differences.cash > 0) {
      return 'Surplus: ' + this.differences.cash.toFixed(2);
    } else if (this.differences.cash < 0) {
      return 'Shortage: ' + Math.abs(this.differences.cash).toFixed(2);
    } else {
      return 'Exact';
    }
  }
},
  methods: {
      async openEndSessionModal() {
    this.showEndSessionModal = true;
    this.loading = true;
    
    try {
      const token = localStorage.getItem('authToken');
      const appId = localStorage.getItem('appId'); // Make sure you have appId stored
      
      const response = await axios.get(
        `${this.$BASE_API_URL}/api/orders/get_payment_info`,
        {
          params: { appId },
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      
      if (response.data.success) {
        this.shiftPayments = response.data.data.payments || [];
        this.calculateExpectedTotals();
      }
    } catch (error) {
      console.error("Failed to fetch payment info:", error);
      this.$toast.error('Failed to load shift payment data');
    } finally {
      this.loading = false;
    }
  },
  
  calculateExpectedTotals() {
    this.expectedTotals = {
      cash: 0,
      mobile: 0,
      credit: 0,
      giftcard: 0,
      account: 0,
      total: 0
    };
    
    // Calculate totals by payment type
    this.shiftPayments.forEach(payment => {
      const type = payment.payment_type.toLowerCase();
      const amount = parseFloat(payment.amount) || 0;
      
      if (type.includes('cash')) {
        this.expectedTotals.cash += amount;
      } else if (type.includes('mobile') || type.includes('mobil')) {
        this.expectedTotals.mobile += amount;
      } else if (type.includes('credit')) {
        this.expectedTotals.credit += amount;
      } else if (type.includes('gift') || type.includes('card')) {
        this.expectedTotals.giftcard += amount;
      } else if (type.includes('account') || type.includes('balance')) {
        this.expectedTotals.account += amount;
      }
    });
    
    this.expectedTotals.total = 
      this.expectedTotals.cash +
      this.expectedTotals.mobile +
      this.expectedTotals.credit +
      this.expectedTotals.giftcard +
      this.expectedTotals.account;
      
    this.calculateCashTotal();
  },
  
  calculateCashTotal() {
    let total = 0;
    for (const [denom, count] of Object.entries(this.cashCounts)) {
      total += parseInt(denom) * (parseInt(count) || 0);
    }
    this.calculatedCashTotal = total;
    this.differences.cash = this.calculatedCashTotal - this.expectedTotals.cash;
  },
  
  updateCashCount(denomination, event) {
    const value = parseInt(event.target.value) || 0;
    this.cashCounts[denomination] = value;
    this.calculateCashTotal();
  },
  
  resetCashCounts() {
    for (const denom in this.cashCounts) {
      this.cashCounts[denom] = 0;
    }
    this.calculateCashTotal();
  },
  
async endSession() {
  this.loading = true;
  
  try {
    const token = localStorage.getItem('authToken');
    const appId = localStorage.getItem('appId');
    const userId = localStorage.getItem('userId');
    const userData = JSON.parse(localStorage.getItem('userData') || '{}');
    
    // Prepare currencyDetail array from cashCounts
    const currencyDetail = [];
    
    // Add cash denominations
    for (const [denom, count] of Object.entries(this.cashCounts)) {
      currencyDetail.push({
        value: denom,
        count: count || 0
      });
    }
    
    // Add other payment methods (these will be filtered out by the API)
    currencyDetail.push({ value: 'Mobile', count: this.expectedTotals.mobile });
    currencyDetail.push({ value: 'Credit', count: this.expectedTotals.credit });
    currencyDetail.push({ value: 'Gift Card', count: this.expectedTotals.giftcard });
    currencyDetail.push({ value: 'Account', count: this.expectedTotals.account });
    
    // First API call - Close POS session and archive orders
    const closePosData = {
      userId: userId || userData.id,
      currencyDetail: currencyDetail,
      appId: appId
    };
    
    const closePosResponse = await axios.post(
      `${this.$BASE_API_URL}/api/orders/close-pos-payment`,
      closePosData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    // Check the response from close-pos-payment
    if (closePosResponse.data && closePosResponse.data.data) {
      const closePosResult = closePosResponse.data.data;
      
      if (closePosResult.status === 'success') {
        // Extract shift_id from the first response
        const shift_id = closePosResult.shift_id;
        
        this.$toast.success(closePosResult.message || 'Session closed successfully. Syncing with ERP...');
        
        try {
          // Second API call - Close daily shift and sync with ERP
          const today = new Date().toISOString().split('T')[0]; // Get current date in YYYY-MM-DD format
          
          const dailyShiftData = {
            appId: appId,
            orderDate: today,
            userId: userId || userData.id,
            shift_id: shift_id // Send the shift_id from the first response
          };
          
          const dailyShiftResponse = await axios.post(
            `${this.$BASE_API_URL}/api/orders/close-daily-shift`,
            dailyShiftData,
            {
              headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json'
              }
            }
          );
          
          if (dailyShiftResponse.data && dailyShiftResponse.data.data) {
            const dailyShiftResult = dailyShiftResponse.data.data;
            
            if (dailyShiftResult.status === 'success') {
              this.$toast.success('Daily shift closed and synced with ERP successfully');
              console.log('ERP Invoice:', dailyShiftResult.invoice_number);
              console.log('Shift ID:', dailyShiftResult.shift_id);
            } else {
              this.$toast.warning('Session closed but daily shift sync failed: ' + (dailyShiftResult.msg || 'Unknown error'));
            }
          }
        } catch (dailyShiftError) {
          console.error("Daily shift sync failed:", dailyShiftError);
          
          if (dailyShiftError.response) {
            const errorMsg = dailyShiftError.response.data?.data?.msg || 
                             dailyShiftError.response.data?.message || 
                             'ERP sync failed';
            this.$toast.warning('Session closed but ERP sync failed: ' + errorMsg);
          } else if (dailyShiftError.request) {
            this.$toast.warning('Session closed but ERP sync failed: No response from server');
          } else {
            this.$toast.warning('Session closed but ERP sync failed: ' + dailyShiftError.message);
          }
        }
        
        // Close modal and reset regardless of second API result
        this.showEndSessionModal = false;
        this.resetCashCounts();
        
      } else if (closePosResult.status === 'errorShift') {
        this.$toast.error(closePosResult.msg || 'No open shift found');
      } else {
        this.$toast.error(closePosResult.msg || 'Failed to end session');
      }
    } else {
      this.$toast.error('Unexpected response from server');
    }
    
  } catch (error) {
    console.error("Failed to end session:", error);
    
    if (error.response) {
      const errorMsg = error.response.data?.data?.msg || 
                       error.response.data?.message || 
                       'Server error occurred';
      this.$toast.error(errorMsg);
    } else if (error.request) {
      this.$toast.error('No response from server. Please check your connection.');
    } else {
      this.$toast.error('Error: ' + error.message);
    }
  } finally {
    this.loading = false;
  }
},
  
  closeModal() {
    this.showEndSessionModal = false;
    this.resetCashCounts();
  },
        navigateToSettings() {
        if (this.$hasPermission('view settings') || 
            this.$hasPermission('view theme') || 
            this.$hasPermission('view printers') || 
            this.$hasPermission('view pos settings') || 
            this.$hasPermission('view floors')) {
            this.$router.push('/settings');
        } else {
            this.$toast.error('Not Permitted');
        }
    },
     checkTablePermission(name, path) {
    if (this.$hasPermission(name)) {
      this.$router.push('/' + path);  
    } else {
      this.$toast.error('Not Permitted');
    }
  },
    async handleLogout() {
      try {
        const token = localStorage.getItem('authToken');
        
        // Call logout API
        await axios.post(
          `${this.$BASE_API_URL}/api/auth/logout`, 
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        // Clear local storage and redirect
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
    }
  }
};
</script>
