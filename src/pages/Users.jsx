import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import AddUser from "../components/AddUser";
import DisplayUser from "../components/DisplayUser";
import Modal from "../components/Modal";
import UserForm from "../components/UserForm";
import { addUser, deleteUser, updateUser } from "../redux/usersSlice";
import { cleanDetails, createUser, hashPassword } from "../utils/auth";
import { clearToken } from "../utils/session";

const Users = () => {
  const dispatch = useDispatch();
  const { list, currentUserId } = useSelector((state) => state.users);
  const [search, setSearch] = useState("");
  // null, { type: "add" }, { type: "edit", user } or { type: "delete", user }
  const [dialog, setDialog] = useState(null);

  const closeDialog = () => setDialog(null);

  const query = search.trim().toLowerCase();
  const matches = list.filter((user) =>
    `${user.firstname} ${user.lastname} ${user.email}`.toLowerCase().includes(query)
  );

  const handleAdd = async (values) => {
    dispatch(addUser(await createUser(values)));
    setSearch("");
    closeDialog();
  };

  const handleEdit = async (values) => {
    const changes = cleanDetails(values);
    if (values.password) {
      changes.passwordHash = await hashPassword(values.password);
    }
    dispatch(updateUser({ id: dialog.user.id, changes }));
    closeDialog();
  };

  const handleDelete = () => {
    // Deleting your own account signs you out
    if (dialog.user.id === currentUserId) clearToken();
    dispatch(deleteUser(dialog.user.id));
    closeDialog();
  };

  return (
    <div className="container py-4 py-md-5">
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <h1 className="h2 fw-bold mb-1">Users</h1>
          <p className="text-secondary mb-0">
            {list.length} {list.length === 1 ? "account" : "accounts"} in total
          </p>
        </div>
        <button
          type="button"
          className="btn btn-primary btn-lg fw-semibold rounded-3"
          onClick={() => setDialog({ type: "add" })}
        >
          Add User
        </button>
      </div>

      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div className="p-3 border-bottom">
          <input
            type="search"
            className="form-control form-control-lg"
            placeholder="Search by name or email"
            aria-label="Search users"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {matches.length > 0 ? (
          <DisplayUser
            allUsers={matches}
            currentUserId={currentUserId}
            editUser={(user) => setDialog({ type: "edit", user })}
            deleteUser={(user) => setDialog({ type: "delete", user })}
          />
        ) : (
          <p className="text-center text-secondary py-5 px-3 mb-0">
            No users match &ldquo;{search.trim()}&rdquo;.
          </p>
        )}
      </div>

      {dialog?.type === "add" && (
        <AddUser submitUser={handleAdd} onClose={closeDialog} />
      )}

      {dialog?.type === "edit" && (
        <Modal title="Edit User" onClose={closeDialog}>
          <UserForm
            user={dialog.user}
            submitLabel="Save Changes"
            onSubmit={handleEdit}
            onCancel={closeDialog}
          />
        </Modal>
      )}

      {dialog?.type === "delete" && (
        <Modal title="Delete User" onClose={closeDialog}>
          <p className="text-break">
            Delete <strong>{dialog.user.firstname} {dialog.user.lastname}</strong> (
            {dialog.user.email})? This cannot be undone.
          </p>
          {dialog.user.id === currentUserId && (
            <p className="fw-semibold">
              This is your own account, so you will be signed out.
            </p>
          )}
          <div className="d-flex justify-content-end gap-2 mt-4">
            <button
              type="button"
              className="btn btn-outline-dark fw-semibold rounded-3"
              onClick={closeDialog}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-primary fw-semibold rounded-3"
              onClick={handleDelete}
            >
              Delete User
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Users;
