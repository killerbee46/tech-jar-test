import React, { useState } from "react";
import { EditFilled, PlusOutlined } from "@ant-design/icons";
import ConfirmDialog from "./ConfirmDialogue";
import TaskForm from "./TaskForm";

const AddTaskModal = ({ handleSave }: any) => {
  return (
    <div>
      <ConfirmDialog
        footer={false}
        modalType="taskAddModal"
        message={<TaskForm handleSave={handleSave} />}
        icon={<button className="bg-[#ae4225] px-3 py-1.5 cursor-pointer text-white rounded">
              <PlusOutlined /> Add Task
            </button>
        }
      />
    </div>
  );
};

export default AddTaskModal;
