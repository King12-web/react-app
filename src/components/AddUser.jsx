import Modal from "./Modal";
import UserForm from "./UserForm";

const AddUser = ({ submitUser, onClose }) => {
  return (
    <Modal title="Add User" onClose={onClose}>
      <UserForm submitLabel="Add User" onSubmit={submitUser} onCancel={onClose} />
    </Modal>
  );
};

export default AddUser;
