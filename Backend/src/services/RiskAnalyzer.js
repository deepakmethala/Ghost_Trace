function analyzeRisk(data) {

    let risk = 0;

    let reasons = [];
    let suggestions = [];

    // Last active

    if (data.lastActiveBefore > 365) {

        risk += 30;
        reasons.push("Account inactive for more than 1 year");
        suggestions.push("Close unused account");

    } else if (data.lastActiveBefore > 180) {

        risk += 20;
        reasons.push("Account inactive for more than 6 months");

    } else if (data.lastActiveBefore > 30) {

        risk += 10;
        reasons.push("Account not recently active");

    }

    // 2FA

    if (!data.has2FA) {

        risk += 25;
        reasons.push("2FA is not enabled");
        suggestions.push("Enable Two Factor Authentication");

    }

    // HTTPS

    if (!data.https) {

        risk += 20;
        reasons.push("Website does not support HTTPS");
        suggestions.push("Avoid using insecure websites");

    }

    // Breach

    if (data.breached) {

        risk += 35;
        reasons.push("Email found in data breach");
        suggestions.push("Change password immediately");

    }

    // Category-based risk

    if (
        data.category === "Payments" ||
        data.category === "Finance"
    ) {

        risk += 15;

    }

    if (
        data.category === "Social Media"
    ) {

        risk += 10;

    }

    // Risk level

    let riskLevel = "Low";

    if (risk >= 70) {

        riskLevel = "High";

    } else if (risk >= 40) {

        riskLevel = "Medium";

    }

    return {

        website: data.website,
        riskPercentage: risk,
        riskLevel,
        reasons,
        suggestions

    };
}

export default analyzeRisk;