document.querySelector("form").addEventListener("submit", function (e) {
	e.preventDefault();
	const inputs = document.querySelectorAll("input");
	const nama = inputs[0].value;
	const nim = inputs[1].value;
	const prodi = inputs[2].value;
	const kelas = document.querySelector("select").value;

	if (nama === "" || nim === "" || prodi === "") {
		document.getElementById("hasil").innerHTML = "Semua kolom harus diisi!";
		return;
	}
	document.getElementById("hasil").innerHTML =
		"<h3>Data Mahasiswa</h3>" +
		"Nama: " + nama + "<br>" +
		"NIM: " + nim + "<br>" +
		"Prodi: " + prodi + "<br>" +
		"Kelas: "+kelas ;

});