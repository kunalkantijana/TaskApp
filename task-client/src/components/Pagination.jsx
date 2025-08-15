export default function Pagination({ page, pages, onChange }) {
  if (!pages || pages <= 1) return null;
  return (
    <div className="flex justify-center items-center gap-3 mt-4">
      <button className="btn border" onClick={()=>onChange(Math.max(1, page-1))} disabled={page===1}>Prev</button>
      <span>Page {page} of {pages}</span>
      <button className="btn border" onClick={()=>onChange(Math.min(pages, page+1))} disabled={page===pages}>Next</button>
    </div>
  );
}
