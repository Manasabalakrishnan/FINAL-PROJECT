function ActivityPanel({
  activities
}) {
  return (
    <div className="card">
      <h3>
        Recent Activity
      </h3>

      {activities.length ===
      0 ? (
        <p>
          No Activities
        </p>
      ) : (
        activities.map(
          activity => (
            <div
              key={
                activity._id
              }
            >
              <p>
                {
                  activity.message
                }
              </p>

              <small>
                {new Date(
                  activity.createdAt
                ).toLocaleString()}
              </small>

              <hr />
            </div>
          )
        )
      )}
    </div>
  );
}

export default ActivityPanel;