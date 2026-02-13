import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, deleteTask, updateTask } from "../redux/blogSlice";

const TodoDesign = () => {
  const datas = useSelector((state) => state.blog.add);
  const dispatch = useDispatch();
  const [data, setData] = useState("");
  console.log("these are datas", data);
  const [editData, setEditData] = useState("");
  console.log(editData);
  // const isExistingPost = datas.find((item) => item.id !== id);

  const handleSubmit = () => {
    if (!data.trim()) return;
    if (editData) {
      dispatch(updateTask({ id: editData, text: data }));
    } else {
      dispatch(
        addTask({
          id: Date.now(),
          text: data,
        }),
      );
    }
    setData("");
  };
  useEffect(() => {
    if (!data) {
      setEditData("");
    }
  }, [data]);

  return (
    <div className="min-h-screen bg-blue-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-700">
          📝 My Todo List
        </h1>

        <div className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Add new task..."
            value={data}
            className="flex-1 border border-gray-300 rounded-lg p-3"
            onChange={(e) => setData(e.target.value)}
          />

          <button
            className="bg-blue-500 text-white px-5 rounded-lg hover:bg-blue-600"
            onClick={handleSubmit}
          >
            {editData ? "Update" : "ADD"}
          </button>
        </div>

        <div className="space-y-3">
          {/* {isExistingPost ? (
            <>
              {datas.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between bg-gray-50 p-3 rounded-xl shadow-sm"
                >
                  <span className="text-gray-700">{item.text}</span>
                  <div className="gap-5">
                    <button
                      className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-red-600"
                      onClick={() => dispatch()}
                    >
                      Edit
                    </button>
                    <button
                      className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
                      onClick={() => dispatch(deleteTask(item.id))}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </>
          ) : ( */}
          {/* <> */}
          {datas.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-gray-50 p-3 rounded-xl shadow-sm"
            >
              <span className="text-gray-700">{item.text}</span>
              <div className="gap-5">
                <button
                  className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-red-600"
                  onClick={() => {
                    setEditData(item.id);
                    setData(item.text);
                  }}
                >
                  Edit
                </button>
                <button
                  className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
                  onClick={() => dispatch(deleteTask(item.id))}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {/* </>
          )} */}
        </div>
      </div>
    </div>
  );
};

export default TodoDesign;
