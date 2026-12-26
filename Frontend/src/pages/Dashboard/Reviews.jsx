import "./Reviews.css";

function renderStars(n) {
  return "★".repeat(n) + "☆".repeat(5 - n);
}

export default function Reviews({ reviews, setReviews }) {
  return (
    <div className="page">
      <h1 className="page-title">Reviews</h1>
      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th className="th">User</th>
              <th className="th">Tourist place</th>
              <th className="th">Rating</th>
              <th className="th">Comment</th>
              <th className="th">Action</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((r) => (
              <tr key={r.id}>
                <td className="td">{r.user}</td>
                <td className="td">{r.place}</td>
                <td className="td">
                  <span className="review-stars">{renderStars(r.rating)}</span>
                </td>
                <td className="td review-comment">{r.comment}</td>
                <td className="td">
                  <button
                    className="btn btn--danger"
                    onClick={() => setReviews((prev) => prev.filter((x) => x.id !== r.id))}
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}