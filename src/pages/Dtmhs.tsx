import { Mahasiswa } from "../data/Mahasiswa";

export default function Dtmhs() {
  return (
    <>
      <h2>Data Mahasiswa</h2>
      <table border={1} cellPadding={5} style={{ borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>NIM</th>
            <th>Nama</th>
            <th>Jurusan</th>
          </tr>
        </thead>
        <tbody>
          {Mahasiswa.map((mhs) => (
            <tr key={mhs.id}>
              <td>{mhs.nim}</td>
              <td>{mhs.nama}</td>
              <td>{mhs.jurusan}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
