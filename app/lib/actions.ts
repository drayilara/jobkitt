"use server"

export const pushFeedbackToSlack = async (data) => {
    const slackFeedbackAppUrl = "https://hooks.slack.com/services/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"

   const response =  await fetch(slackFeedbackAppUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: `Feedback received from: ${data.email ? data.email : "unkown user"}\nFeedback: ${data.feedback}`,
        }),
      });

      console.log("Response from posting to slack: ", response.json())
}

