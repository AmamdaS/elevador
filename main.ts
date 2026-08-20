// BOTÃO A: IR PARA O TÉRREO (ANDAR 1)
input.onButtonPressed(Button.A, function () {
    if (andar_atual == 2) {
        // P1 liga (Avisa Arduino para Descer)
        pins.digitalWritePin(DigitalPin.P1, 1)
        // Espera o tempo de 1 andar
        basic.pause(tempo_por_andar)
        // P1 desliga (Para)
        pins.digitalWritePin(DigitalPin.P1, 0)
        andar_atual = 1
    } else if (andar_atual == 3) {
        pins.digitalWritePin(DigitalPin.P1, 1)
        // Espera o tempo de 2 andares
        basic.pause(tempo_por_andar * 2)
        pins.digitalWritePin(DigitalPin.P1, 0)
        andar_atual = 1
    }
    basic.showNumber(andar_atual)
})
// BOTÃO A+B: IR PARA O ANDAR 3
input.onButtonPressed(Button.AB, function () {
    if (andar_atual == 1) {
        // P0 liga (Subir)
        pins.digitalWritePin(DigitalPin.P0, 1)
        // Espera o tempo de 2 andares
        basic.pause(tempo_por_andar * 2)
        pins.digitalWritePin(DigitalPin.P0, 0)
        andar_atual = 3
    } else if (andar_atual == 2) {
        pins.digitalWritePin(DigitalPin.P0, 1)
        basic.pause(tempo_por_andar)
        pins.digitalWritePin(DigitalPin.P0, 0)
        andar_atual = 3
    }
    basic.showNumber(andar_atual)
})
// BOTÃO B: IR PARA O ANDAR 2
input.onButtonPressed(Button.B, function () {
    if (andar_atual == 1) {
        // P0 liga (Avisa Arduino para Subir)
        pins.digitalWritePin(DigitalPin.P0, 1)
        basic.pause(tempo_por_andar)
        // P0 desliga (Para)
        pins.digitalWritePin(DigitalPin.P0, 0)
        andar_atual = 2
    } else if (andar_atual == 3) {
        // P1 liga (Descer)
        pins.digitalWritePin(DigitalPin.P1, 1)
        basic.pause(tempo_por_andar)
        pins.digitalWritePin(DigitalPin.P1, 0)
        andar_atual = 2
    }
    basic.showNumber(andar_atual)
})
let andar_atual = 0
let tempo_por_andar = 0
tempo_por_andar = 2000
andar_atual = 1
basic.showNumber(andar_atual)
