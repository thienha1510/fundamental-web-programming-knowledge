export const metadata = { title: "Thử cache catalog ngoài" };
export default async function CatalogPage() {
  const url = process.env.CATALOG_URL ?? "http://localhost:4100/lessons";
  const response = await fetch(url, { next: { revalidate: 60 } });
  if (!response.ok) throw new Error("Catalog HTTP " + response.status);
  const data = await response.json();
  return (
    <main>
      <h1>Catalog ngoài</h1>
      <p>Lượt gọi API được cache: {data.calls}</p>
      <p>API tạo dữ liệu lúc: {data.generatedAt}</p>
      <ul>
        {data.lessons.map((title) => (
          <li key={title}>{title}</li>
        ))}
      </ul>
    </main>
  );
}
