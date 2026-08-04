// import purecss grids
import "purecss/build/grids-min.css";
import "purecss/build/grids-responsive-min.css";

// import custom styles
import "/src/sass/style.scss";

import JustValidate from "just-validate";

// Touch Form validation
try {
  const validatorTouch = new JustValidate(".touch__form");

  validatorTouch
    .addField("#name", [
      {
        rule: "required",
        errorMessage: "Please enter your name",
      },
      {
        rule: "minLength",
        value: 3,
        errorMessage: "Name must be at least 3 characters",
      },
    ])
    .addField("#email", [
      {
        rule: "required",
      },
      {
        rule: "email",
      },
    ])
    .addField(
      "#question",
      [
        {
          rule: "required",
        },
        {
          rule: "minLength",
          value: 5,
        },
        {
          // Anti-XSS Sanitization rule
          rule: "customRegexp",
          value: /^[^<>]+$/,
          errorMessage: "HTML tags and special characters are not allowed",
        },
      ],
      {
        errorsContainer: document
          .querySelector("#question")
          .parentElement.querySelector(".textarea-error-message"),
      },
    )
    .addField(
      "#checkbox",
      [
        {
          rule: "required",
        },
      ],
      {
        errorsContainer: document
          .querySelector("#checkbox")
          .parentElement.parentElement.querySelector(".checkbox-error-message"),
      },
    )
    .onSuccess(async (event) => {
      event.preventDefault();
      console.log("Validation passed! Starting fetch...");

      const form = event.currentTarget;
      const formData = new FormData(form);

      // Create a JSON object from the form data
      const payload = {
        name: formData.get("name"),
        email: formData.get("email"),
        question: formData.get("question"),
        agreedToTerms: formData.get("checkbox") === "on",
      };

      // Enter the webhook URL from n8n
      // const webhookUrl =
      //   "https://n8n.bon.kharkov.ua/webhook-test/0591ecd6-296c-4639-b02f-6ab02a93d243";
      // const webhookUrl =
      //   "https://n8n.bon.kharkov.ua/webhook/0591ecd6-296c-4639-b02f-6ab02a93d243";
      // const webhookUrl =
      //   "https://fled-rethink-daughter.ngrok-free.dev/webhook-test/test-form";
      const webhookUrl =
        "https://fled-rethink-daughter.ngrok-free.dev/webhook/test-form";

      try {
        // Sending the data to n8n
        const response = await fetch(webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (response.ok) {
          console.log("Success: Form was sent to n8n");
          form.reset();
          // Here, you can add the logic to display the message "Thank you for your enquiry!" to the user
        } else {
          console.error("Error: n8n responded with status", response.status);
        }
      } catch (error) {
        console.error("Network error while sending form:", error);
      }
    });
} catch (e) {
  console.error("JustValidate initialization error:", e);
}
