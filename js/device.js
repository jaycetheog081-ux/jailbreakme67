var JailbreakMeDevice = (function () {
    var ua = navigator.userAgent;

    var devices = {
        "iPhone3,1": ["iPhone 4", "A4", 32],
        "iPhone3,2": ["iPhone 4", "A4", 32],
        "iPhone3,3": ["iPhone 4", "A4", 32],
        "iPhone4,1": ["iPhone 4S", "A5", 32],
        "iPhone5,1": ["iPhone 5", "A6", 32],
        "iPhone5,2": ["iPhone 5", "A6", 32],
        "iPhone5,3": ["iPhone 5c", "A6", 32],
        "iPhone5,4": ["iPhone 5c", "A6", 32],
        "iPhone6,1": ["iPhone 5s", "A7", 64],
        "iPhone6,2": ["iPhone 5s", "A7", 64],

        "iPad2,1": ["iPad 2", "A5", 32],
        "iPad2,2": ["iPad 2", "A5", 32],
        "iPad2,3": ["iPad 2", "A5", 32],
        "iPad2,4": ["iPad 2", "A5", 32],
        "iPad3,1": ["iPad 3", "A5X", 32],
        "iPad3,2": ["iPad 3", "A5X", 32],
        "iPad3,3": ["iPad 3", "A5X", 32],
        "iPad3,4": ["iPad 4", "A6X", 32],
        "iPad3,5": ["iPad 4", "A6X", 32],
        "iPad3,6": ["iPad 4", "A6X", 32],
        "iPad4,1": ["iPad Air", "A7", 64],
        "iPad4,2": ["iPad Air", "A7", 64],
        "iPad4,3": ["iPad Air", "A7", 64],

        "iPod5,1": ["iPod touch 5", "A5", 32]
    };

    function version() {
        var match = ua.match(/OS (\d+)[._](\d+)/);

        if (!match) {
            return null;
        }

        return {
            major: parseInt(match[1], 10),
            minor: parseInt(match[2], 10)
        };
    }

    function family() {
        if (/iPad/.test(ua)) return "iPad";
        if (/iPod/.test(ua)) return "iPod";
        if (/iPhone/.test(ua)) return "iPhone";

        return "Unknown";
    }

    function modelIdentifier() {
        /*
         * Safari does not expose the actual hardware identifier.
         * This field is intentionally not guessed from the UA.
         */
        return null;
    }

    function inspect() {
        var v = version();

        return {
            family: family(),
            ios: v ? v.major + "." + v.minor : "Unknown",
            major: v ? v.major : null,
            minor: v ? v.minor : null,
            model: modelIdentifier(),
            hardware: "Unverified",
            architecture: "Unverified",
            browser: /Safari/.test(ua) && !/Chrome|CriOS/.test(ua)
                ? "Safari"
                : "Other",
            supportedOS: !!v &&
                (v.major === 6 || v.major === 7)
        };
    }

    function lookup(identifier) {
        var result = devices[identifier];

        if (!result) return null;

        return {
            name: result[0],
            chip: result[1],
            bits: result[2]
        };
    }

    return {
        inspect: inspect,
        lookup: lookup
    };
})();
