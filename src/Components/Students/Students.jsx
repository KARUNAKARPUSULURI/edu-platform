import React, { useState } from "react";
import { Table, Button, Input, message, Spin, Modal, Space } from "antd";
import { DeleteOutlined, ExclamationCircleOutlined, SearchOutlined } from "@ant-design/icons";
import { useDeleteStudentMutation, useGetStudentsQuery } from "../../redux/apislice";

const { confirm } = Modal;

const Students = () => {
    const { data: students, isLoading, error, refetch } = useGetStudentsQuery();
    const [deleteStudent] = useDeleteStudentMutation();

    const [searchInput, setSearchInput] = useState("");
    const [searchText, setSearchText] = useState("");

    const filteredStudents = students?.filter(student =>

        student.name.toLowerCase().includes(searchText.toLowerCase()) ||
        student.email.toLowerCase().includes(searchText.toLowerCase())

    )

    const handleSearch = () => {
        setSearchText(searchInput);
    }

    const handleReset = () => {
        setSearchInput("");
        setSearchText("");
    }



    const handleDelete = (id, name) => {
        confirm({
            title: `Are you sure you want to delete ${name}?`,
            icon: <ExclamationCircleOutlined />,
            content: "This action cannot be undone.",
            onOk: async () => {
                await deleteStudent(id);
                message.success(`Successfully deleted ${name}`);
                refetch();
            },
            onCancel() {
                message.info("Deletion cancelled.");
            },
        });
    };

    const columns = [
        { title: "ID", dataIndex: "id", key: "id", sorter: (a, b) => a.id - b.id },
        { title: "Name", dataIndex: "name", key: "name", sorter: (a, b) => a.name.localeCompare(b.name) },
        { title: "Email", dataIndex: "email", key: "email", sorter: (a, b) => a.email.localeCompare(b.email) },
        {
            title: "Gender", dataIndex: "gender", key: "gender", sorter: (a, b) => a.gender.localeCompare(b.gender),
            filter: [{text : "Male", value : "Male"}, {text : "Female", value : "Female"}],
            onFilter : (value, record) => record.gender === value
        },
        { title: "Class", dataIndex: "class", key: "class", sorter: (a, b) => a.class.localeCompare(b.class) },
        {
            title: "Action",
            key: "action",
            render: (_, record) => (
                <Button
                    type="primary"
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => handleDelete(record.id, record.name)}
                >
                    Delete
                </Button>
            ),
        },
    ];

    return (
        <div style={{ padding: "20px", background: "#fff" }}>
            <h2>Students Management</h2>

            <Space>
                <Input
                    placeholder="Search by name or email"
                    value={searchInput}
                    style={{ width: "300px" }}
                    onChange={e => setSearchInput(e.target.value)}
                />

                <Button
                    onClick={handleSearch}
                    icon={<SearchOutlined />}
                    type="primary"
                >
                    Search
                </Button>

                <Button
                    onClick={handleReset}
                >
                    Reset
                </Button>
            </Space>


            {isLoading ? (
                <Spin size="large" />
            ) : error ? (
                <p style={{ color: "red" }}>Error loading students! Please try again.</p>
            ) : (
                <Table dataSource={filteredStudents} columns={columns} rowKey="id" pagination={{ pageSize: 10 }} />
            )}
        </div>
    );
};

export default Students;
