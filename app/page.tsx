
import { connectDB } from "@/util/database";

export default async function Home() {
  const client = await connectDB;
  const db = client.db("forum");
  const result = await db.collection("post").find().toArray();

  return (
        <div style={{padding: 20}}>
          <h1> 홈 </h1>
          {result.length > 0 ? (
              <>
                <h3>{result[0].title}</h3>
                <p>{result[0].content}</p>
              </>
          ) : (
              <p>데이터가 없습니다.</p>
          )}
        </div>
  );
}