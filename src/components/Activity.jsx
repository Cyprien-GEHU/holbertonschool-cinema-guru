import "./components.css";

const activityLabels = {
  favorite: "added to favorites",
  removeFavorited: "removed from favorites",
  watchLater: "added to watch later",
  removeWatchLater: "removed from watch later",
};

export default function Activity({ username, movieTitle, activityType }) {
  const date = new Date();
  const formattedDate = date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const label = activityLabels[activityType] || 'interacted with';

  return (
    <li className="activity-list">
        <p>
            <span className="span-act">{username}</span> {label}{' '}
            <span className="span-act">{movieTitle}</span> -{' '}
            <span className="date-act">{formattedDate}</span>
        </p>
    </li>
  )
}
