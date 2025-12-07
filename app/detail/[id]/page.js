import { connectDB } from "@/util/database";
import { ObjectId } from "mongodb";

export default async function Detail( { params }) {
  const { id } = await params;

  console.log("id =", id);
  console.log("isValid =", ObjectId.isValid(id));

  const db = (await connectDB).db("forum");
  const result = await db.collection("post").findOne({
    _id: new ObjectId(id),
  });

  console.log("result =", result);

  if (!result) {
    return <div style={{ padding: 20 }}>존재하지 않는 글입니다.</div>;
  }

  return (
      <div style={{ padding: 20 }}>
        <h1>상세 페이지</h1>
        <h3>{result.title}</h3>
        <p>{result.content}</p>
      </div>
  );
}
