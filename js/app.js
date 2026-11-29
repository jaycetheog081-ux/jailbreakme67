(function () {
    var device = JailbreakMeDevice.inspect();

    function update(id, value) {
        document.getElementById(id).innerHTML = value;
    }

    function compatibility() {
        var supported = device.supportedOS &&
            device.family !== "Unknown" &&
            device.browser === "Safari";

        update("device", device.family);
        update("ios", device.ios);
        update("browser", device.browser);

        update(
            "compatibility",
            supported ? "Version supported" : "Unsupported"
        );

        update(
            "message",
            supported
                ? "Firmware is within the research target. Hardware verification required."
                : "This configuration is outside the current target."
        );

        document.getElementById("jailbreakButton").disabled = true;
    }

    document.getElementById("checkButton").onclick = compatibility;

    compatibility();
})();
