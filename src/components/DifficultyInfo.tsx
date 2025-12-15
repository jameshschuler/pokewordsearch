export function DifficultyInfo() {
  return (
    <div className="flex flex-col gap-4 mt-4">
      <div>
        <h3 className="text-lg">Easy</h3>
        <ul className="list-disc ml-5 mt-1">
          <li>8 words</li>
          <li>Words can be oriented top to bottom or left to right</li>
        </ul>
      </div>
      <div>
        <h3 className="text-lg">Medium</h3>
        <ul className="list-disc ml-5 mt-1">
          <li>12 words</li>
        </ul>
      </div>
    </div>
  );
}
