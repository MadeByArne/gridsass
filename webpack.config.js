module.exports = {
    experiments: {
        // webpack >= 5.109 defaults this to "auto", which turns native CSS off
        // as soon as a rule with a loader matches .css — so set it explicitly.
        css: true,
    },
    module: {
        rules: [
            {
                test: /\.s?css$/i,
                // webpack parses the CSS that sass-loader emits, injects it,
                // extracts a per-chunk .css file, and handles *.module.scss
                type: "css/auto",
                use: ["sass-loader"],
            },
        ],
    },
};