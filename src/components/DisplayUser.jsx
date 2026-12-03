// The API's /login doesn't send a join date, so some accounts have none
const formatDate = (isoDate) =>
  isoDate
    ? new Date(isoDate).toLocaleDateString(undefined, { dateStyle: "medium" })
    : "—";

const DisplayUser = ({ allUsers, currentUserId, deleteUser, editUser }) => {
  return (
    <table className="table table-hover align-middle mb-0 user-table">
      <thead>
        <tr className="small text-uppercase">
          <th scope="col" className="text-secondary">User</th>
          <th scope="col" className="text-secondary d-none d-md-table-cell">Joined</th>
          <th scope="col" className="text-secondary text-end">Actions</th>
        </tr>
      </thead>
      <tbody>
        {allUsers.map((user) => {
          const fullName = `${user.firstname} ${user.lastname}`;

          return (
            <tr key={user.id}>
              <td>
                <div className="d-flex align-items-center gap-3">
                  <span className="avatar d-none d-sm-inline-flex" aria-hidden="true">
                    {user.firstname[0]}
                    {user.lastname[0]}
                  </span>
                  <div className="text-break">
                    <div className="fw-semibold">
                      {fullName}
                      {user.id === currentUserId && (
                        <span className="badge badge-outline ms-2">You</span>
                      )}
                    </div>
                    <div className="small text-secondary">{user.email}</div>
                  </div>
                </div>
              </td>
              <td className="text-secondary text-nowrap d-none d-md-table-cell">
                {formatDate(user.createdAt)}
              </td>
              <td className="text-end">
                <div className="d-inline-flex flex-column flex-sm-row gap-2">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-dark fw-semibold"
                    aria-label={`Edit ${fullName}`}
                    onClick={() => editUser(user)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-dark fw-semibold"
                    aria-label={`Delete ${fullName}`}
                    onClick={() => deleteUser(user)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default DisplayUser;
