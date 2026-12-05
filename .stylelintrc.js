module.exports = {
    "extends": [
        "stylelint-config-standard-scss",
        "stylelint-config-recess-order"
    ],
    "rules": {
        "declaration-block-no-redundant-longhand-properties": [true, { "ignoreShorthands": ["inset"] }],
        "scss/dollar-variable-colon-space-after": "at-least-one-space",
        "scss/dollar-variable-empty-line-before": null
    }
};
