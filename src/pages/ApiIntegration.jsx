import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setData } from "../redux/dataSlice";

function ApiIntegration() {
    // const [dataList, setDataList] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const itemParPage = 3;
    const dispatch = useDispatch();
    const [open, setOpen] = useState(false);
    const [editIndex, setEditIndex] = useState(null);
    const id = useRef(null);
    const name = useRef("");
    const username = useRef("");
    const email = useRef("");
    const address = useRef("");
    const [search, setSearch] = useState("");
    const [debounceSearch, setDebounceSearch] = useState("");
    const [sortOrder, setSortOrder] = useState('asc');
   const dataList = useSelector((state)=>state.Data.AllData)


    const filteredData = dataList.filter((item) => {
        return item.name.toLowerCase().includes(debounceSearch.toLowerCase());
    });

    const sortedData = [...filteredData].sort((a, b) => {
        if (sortOrder === "asc") {
            return a.name.localeCompare(b.name);
        } else {
            return b.name.localeCompare(a.name);
        }
    })


    const startIndex = (currentPage - 1) * itemParPage;
    const endIndex = startIndex + itemParPage;
    const currentData = sortedData.slice(startIndex, endIndex);
    const totalData = Math.ceil(dataList.length / itemParPage);

    const getData = async () => {
        try {
            const result = await axios.get("https://jsonplaceholder.typicode.com/users")
            if (result) {
                // setDataList(result?.data);
                dispatch(setData(result?.data));
                console.log("DataList : ", result?.data)
            }

        } catch (err) {
            console.log("Error : ", err)
        }
    }

    const handleRemove = (itemId) => {
        // const index = dataList.findIndex(data => data.id == itemId);
        // dataList.splice(index, 1);

        const deletedData = dataList.filter(item=>item.id !== itemId)
        // setDataList([...dataList]);
        dispatch(setData(deletedData));
    }

    const handleEdit = (itemId) => {
        const index = dataList.findIndex(data => data.id == itemId);
        const item = dataList[index];
        console.log(item)
        setEditIndex(index);
        setOpen(true);

        setTimeout(() => {
            id.current.value = item.id;
            name.current.value = item.name;
            username.current.value = item.username;
            email.current.value = item.email;
        }, 0)

    }

    const handleAdd = (e) => {
        try {
            e.preventDefault();
            let Id = id.current.value;
            let Name = name.current.value;
            let Username = username.current.value;
            let Email = email.current.value;
            let Address = address.current.value;
            const newData = { id: Id, name: Name, username: Username, email: Email, address: Address }

            if (editIndex !== null) {
                const updatedData = [...dataList];
                updatedData[editIndex] = newData;
                // setDataList(updatedData)
                dispatch(setData(updatedData));
                setEditIndex(null); // ✅ VERY IMPORTANT

            } else {
                // setDataList([...dataList, newData]);
                dispatch(setData([...dataList,newData]));

            }
            setOpen(false);
        } catch (err) {
            console.log(err);
        }



    }

    useEffect(() => {
        getData();
    }, [])


    useEffect(() => {
        const timer = setTimeout(() => {
            setDebounceSearch(search)
        }, 500);
        return () => clearTimeout(timer);
    }, [search]);

    return (
        <>
            <h3 className="text-center">Api Integration</h3>
            <div className=" mt-1 p-5">
                <div className="d-flex justify-content-between mb-3">
                    <input type="text" className="form-control w-25" value={search} placeholder="Search" onChange={(e) => {
                        setSearch(e.target.value);
                        setCurrentPage(1);
                    }} />
                    <select className="form-select w-25" value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}>
                        <option value="asc">Sort A → Z</option>
                        <option value="desc">Sort Z → A</option>
                    </select>
                </div>
                <table className="table table-resposive">
                    <thead className="p-5 bg-success text-center">
                        <th>Id</th>
                        <th>Name</th>
                        <th>UserName</th>
                        <th>Email</th>
                        <th>Address</th>
                        <th>Delete</th>
                        <th>Edit</th>
                    </thead>
                    <tbody className="table text-center">
                        {currentData.map((item, index) => (
                            <tr key={index}>
                                <td>{item.id}</td>
                                <td>{item.name}</td>
                                <td>{item.username}</td>
                                <td>{item.email}</td>
                                <td>{item.address?.city},{item.address?.street}</td>
                                <td><button className="btn btn-outline-danger" onClick={() => handleRemove(item.id)}>Delete</button></td>
                                <td><button className="btn btn-outline-primary" onClick={() => handleEdit(item.id)}>Edit</button></td>
                            </tr>
                        ))}

                    </tbody>
                </table>
                <div className="d-flex justify-content-between align-items-center mt-3">
                    <button className="btn btn-primary" onClick={() => setOpen(true)}>Add New item</button>

                    <div className="d-flex gap-3">
                        <button className="btn btn-outline-primary" disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>Prev</button>
                        <span>Page {currentPage} of {totalData}</span>
                        <button className="btn btn-outline-primary" disabled={currentPage === totalData} onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
                    </div>
                </div>
            </div>

            {open && (
                <div className="p-5 modal show d-block" tabIndex="-1" style={{ zIndex: 1050 }} role="dialog">
                    <div className="modal-dialog d-flex justify-content-center">
                        <div className="modal-content w-75">
                            <h3 className="text-center">Add New Item</h3>
                            <div className="p-5">
                                <input className="form-control mb-1" ref={id} placeholder="Enter Id" />
                                <input className="form-control mb-1" ref={name} placeholder="Enter your Name" />
                                <input className="form-control mb-1" ref={username} placeholder="Enter your UserName" />
                                <input className="form-control mb-1" ref={email} placeholder="Enter your Email" />
                                <input className="form-control mb-1" ref={address} placeholder="Enter your Address" />
                            </div>
                            <button className="btn btn-primary" onClick={handleAdd}>
                                {editIndex !== null ? "Update" : "Add"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default ApiIntegration;