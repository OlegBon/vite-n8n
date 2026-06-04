// import purecss grids
import "purecss/build/grids-min.css";
import "purecss/build/grids-responsive-min.css";

// import custom styles
import "/src/sass/style.scss";

// Touch Form validation
try {
  const validatorTouch = new JustValidate(".touch__form");
  // const validator = new JustValidate("form", { submitFormAutomatically: true });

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
    .onSuccess((event) => {
      const form = event.currentTarget;
      const formData = new FormData(form);

      fetch("https://httpbin.org/post", {
        method: "POST",
        body: formData,
      })
        .then((res) => res.json())
        .then((data) => {
          console.log("Success Form Touch - form was sent", data);
          form.reset();
        });
    });
} catch (e) {}
