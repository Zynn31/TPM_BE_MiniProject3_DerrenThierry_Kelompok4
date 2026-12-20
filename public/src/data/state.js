let tagihan = [];

export const getAll = () => [...tagihan];

export const setAll = (data) => {
  tagihan = [...data];
};

export const findById = (id) => tagihan.find((t) => t.id === id);

export const search = (kata) =>
  tagihan.filter((t) => t.nama.toLowerCase().includes(kata.toLowerCase()));

export const hitungTotal = () => {
  const semuaNominal = tagihan.map((t) => t.nominal);
  const nominalBelum = tagihan.filter((t) => !t.lunas).map((t) => t.nominal);
  let total = 0;
  let kurang = 0;
  semuaNominal.forEach((n) => { total += n; });
  nominalBelum.forEach((n) => { kurang += n; });
  return { total, kurang, sudah: total - kurang };
};