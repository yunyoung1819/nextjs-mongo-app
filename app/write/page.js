export default function Write() {
  return (
      <div style={{ padding: 20 }}>
        <h1> 글 작성 </h1>
        <form action="/api/post/new" method="POST">
          <div style={{ marginBottom: 8 }}>
               <input
                 name="title"
                 placeholder="글제목"
                 style={{ width: "100%", padding: 8 }}
               />
          </div>
          <div style={{ marginBottom: 8 }}>
            <textarea
              name="content"
              placeholder="글 내용"
              rows={5}
              style={{ width: "100%", padding: 8 }}
              />
          </div>
          <button type="submit">등록</button>
        </form>
      </div>
  );
}