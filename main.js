    function togglePassword() {
            const input = document.getElementById("password");
            const eyeOpen = document.getElementById("eye-open");
            const eyeClose = document.getElementById("eye-close");

            if (input.type === "password") {
                input.type = "text";

                eyeOpen.classList.add("hidden");
                eyeClose.classList.remove("hidden");
            } else {
                input.type = "password";

                eyeClose.classList.add("hidden");
                eyeOpen.classList.remove("hidden");
            }
        }