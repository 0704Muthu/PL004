module.exports = {
  default: {
    require: ["./stepDefinition/*.js", "./support/*.js"],
    "format": [
      



            [

                "html",

                "cucumber-report.html"

            ],

            "summary",

            "progress-bar",

            "json:./cucumber-report.json"

        ],
    publishQuiet: true,
    paths: ["./feature/*.feature"]
  }
};