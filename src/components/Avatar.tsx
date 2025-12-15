interface AvatarProps {
  imageUrl?: string;
}

export function Avatar({ imageUrl }: AvatarProps) {
  return imageUrl ? (
    <div className="avatar">
      <div className="w-24 rounded">
        <img src={imageUrl} />
      </div>
    </div>
  ) : (
    <div className="avatar placeholder">
      <div className="bg-neutral text-neutral-content rounded-full w-24">
        <span className="text-3xl">?</span>
      </div>
    </div>
  );
}
