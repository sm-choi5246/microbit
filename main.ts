bluetooth.onUartDataReceived(serial.delimiters(Delimiters.NewLine), function () {
    데이터 = bluetooth.uartReadUntil(serial.delimiters(Delimiters.NewLine))
    if (데이터 == "ID1") {
        servos.P1.setAngle(90)
    } else if (데이터 == "ID2") {
        servos.P1.setAngle(45)
    } else if (데이터 == "ID3") {
        servos.P1.setAngle(0)
    }
})
bluetooth.onBluetoothConnected(function () {
    basic.showIcon(IconNames.Yes)
})
bluetooth.onBluetoothDisconnected(function () {
    basic.showIcon(IconNames.No)
})
input.onButtonPressed(Button.A, function () {
    music.play(music.builtinPlayableSoundEffect(soundExpression.hello), music.PlaybackMode.UntilDone)
    basic.showIcon(IconNames.Heart)
    servos.P1.setAngle(90)
})
input.onButtonPressed(Button.B, function () {
    music.play(music.builtinPlayableSoundEffect(soundExpression.giggle), music.PlaybackMode.UntilDone)
    basic.showIcon(IconNames.Yes)
    servos.P1.setAngle(0)
})
let 데이터 = ""
bluetooth.startUartService()
basic.showString(control.deviceName())
