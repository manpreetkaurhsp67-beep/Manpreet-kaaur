import { useState } from "react"

import CategoryService from '../../../services/CategoryService'
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import CloudinaryService from '../../../services/CloudinaryService'

export default function AddCategory() {

    const [categoryName, setCategoryName] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState('');

    const nav = useNavigate()

    async function addCategory(e) {
        e.preventDefault()
        try {

            let imageUrl = ""
            if (image) {
                imageUrl = await CloudinaryService.upload(image)
            }

            let payload = {
                name: categoryName,
                description: description,
                image: imageUrl
            }
            CategoryService.add(payload)
            nav(-1)
            toast.success("Category Added")
        } catch (err) {
            toast.error("Error adding category")
            console.log("Error: ", err)
        }
    }

    return (
        <>
            <div className="contact_section layout_padding">
                <div className="container">
                    <div className="row">
                        <div className="col-sm-12">
                            <h1 className="contact_taital">Add Category</h1>
                        </div>
                    </div>
                </div>
                <div className="container-fluid">
                    <div className="contact_section_2">
                        <div className="row">
                            <div className="col-md-12">
                                <div className="mail_section_1">
                                    <form onSubmit={addCategory}>
                                        <input
                                            type="text"
                                            className="mail_text"
                                            placeholder="Category Name"
                                            name="Category Name"
                                            onChange={(e)=>{setCategoryName(e.target.value)}}
                                        />
                                        <input
                                            type="text"
                                            className="mail_text"
                                            placeholder="Category Description"
                                            name="Category Description"
                                            onChange={(e)=>{setDescription(e.target.value)}}
                                        />
                                        <input
                                            type="file"
                                            className="mail_text"
                                            placeholder="Choose Image"
                                            onChange={(e)=>{setImage(e.target.files[0])}}
                                        />

                                        <div className="text-center my-4">
                                            <button className="btn btn-danger my-4" type="submit">
                                                Add Category
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}