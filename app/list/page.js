import Link from "next/link";
import { connectDB } from "@/util/database";
import DetailLink from "./DetailLink";

export default async function List() {
  const db = (await connectDB).db("forum");
  const result = await db.collection("post").find().toArray();

  return (
      <div className="list-bg" style={{ padding: 20 }}>
        <h1>글 목록</h1>
        {result.map((item) => (
            <div
              className="list-item"
              key={item._id.toString()}
              style={{
                border: "1px solid #ddd",
                padding: 12,
                marginBottom: 8,
              }}
            >
              {/* 제목/내용은 클릭 시 상세로 가는 Link */}
              <Link href={`/detail/${item._id.toString()}`}>
                <h4>{item.title}</h4>
                <p>{item.content}</p>
              </Link>

              {/* 버튼으로 useRouter 이동 */}
              <DetailLink id={item._id.toString()} />
            </div>
        ))}
      </div>
  );
}