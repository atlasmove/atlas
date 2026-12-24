const requirements = {
    "united-kingdom": {
        study: {
            groups: {
                brake: ["af", "cm", "mm", "sd"]
            },
            default: {
                sections: [
                    {title: "Whp needs a visa?", text: "SAMPLE: default answer."},
                    {title: "Main routes", list: ["SAMPLE route one", "SAMPLE route two"]},
                    {title: "Cost and timing", text: "SAMPLE: cost and timing."}
                ],
                link: "https://www.gov.uk/student-visa",
                checked: "2026-11-17",
                verified: false
            },
            byGroup: {
                brake: {
                    sections: [
                        {title: "Who needs a visa?", text: "SAMPLE: what is different for this group."}
                    ],
                link: "https://www.gov.uk/student-visa",
                checked: "2026-11-17",
                verified: false
                }
            }
        }
    }
}