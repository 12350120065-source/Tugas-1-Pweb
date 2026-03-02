const form = document.getElementById("registrationForm");
const output = document.getElementById("output");
const range = document.getElementById("range");
const rangeValue = document.getElementById("rangeValue");

rangeValue.textContent = range.value;

range.addEventListener("input", function() {
    rangeValue.textContent = range.value;
});

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value;
    const email = document.getElementById("email").value;
    const umur = document.getElementById("umur").value;
    const jurusan = document.getElementById("jurusan").value;
    const alamat = document.getElementById("alamat").value;

    const jk = document.querySelector('input[name="jk"]:checked');
    const hobi = document.querySelectorAll('input[name="hobi"]:checked');

    let daftarHobi = [];
    hobi.forEach(function(item) {
        daftarHobi.push(item.value);
    });

    if (!jk) {
        alert("Pilih jenis kelamin!");
        return;
    }

    output.innerHTML = `
        <h3>Data Berhasil Dikirim</h3>
        <p><b>Nama:</b> ${nama}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Umur:</b> ${umur}</p>
        <p><b>Jenis Kelamin:</b> ${jk.value}</p>
        <p><b>Hobi:</b> ${daftarHobi.join(", ")}</p>
        <p><b>Jurusan:</b> ${jurusan}</p>
        <p><b>Alamat:</b> ${alamat}</p>
        <p><b>Tingkat Kepuasan:</b> ${range.value}</p>
    `;
});