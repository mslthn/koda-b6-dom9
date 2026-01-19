document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("#form");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const nama = document.querySelector("#nama").value;
        const umur = document.querySelector("#umur").value;

        const gender = document.querySelector(
            'input[name="gender"]:checked'
        )?.value;

        const perokok = document.querySelector(
            'input[name="perokok"]:checked'
        )?.value;

        const rokok = [];
        document.querySelectorAll('input[type="checkbox"]:checked')
            .forEach(item => rokok.push(item.value));

        const surveyData = {
            nama,
            umur,
            gender,
            perokok,
            rokok
        };

        const surveys = JSON.parse(localStorage.getItem("surveyData")) || [];

        surveys.push(surveyData);

        localStorage.setItem("surveyData", JSON.stringify(surveys));

        alert("Data survey berhasil disimpan!");
        form.reset();
    });
});
