import { useEffect, useState } from "react"
import CategoryService from '../../../services/CategoryService'
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import CloudinaryService from '../../../services/CloudinaryService'

export default function EditCategory() {

    const [categoryName, setCategoryName] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState('');

    const params = useParams()
    const nav = useNavigate()

    async function editCategory(e) {
        e.preventDefault()
        try {

            let imageUrl = ""
            let payload = {}
            if (image) {
                imageUrl = await CloudinaryService.upload(image)
                payload = {
                    name: categoryName,
                    description: description,
                    image: imageUrl
                }
            } else {
                payload = {
                    name: categoryName,
                    description: description,
                }
            }


            CategoryService.update(payload, params.id)
            nav(-1)
            toast.success("Category Updated")
        } catch (err) {
            toast.error("Error updating category")
            console.log("Error: ", err)
        }
    }


    async function getCategoryDetails() {
        const res = await CategoryService.single(params.id)
        if (res) {
            setCategoryName(res.name)
            setDescription(res.description)
        }

    }

    useEffect(() => {
        getCategoryDetails()
    }, [])

    return (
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
                                <form onSubmit={editCategory}>
                                    <input
                                        type="text"
                                        className="mail_text"
                                        placeholder="Category Name"
                                        name="Category Name"
                                        value={categoryName}
                                        onChange={(e) => { setCategoryName(e.target.value) }}
                                    />
                                    <input
                                        type="text"
                                        className="mail_text"
                                        placeholder="Category Description"
                                        name="Category Description"
                                        value={description}
                                        onChange={(e) => { setDescription(e.target.value) }}
                                    />
                                    <input
                                        type="file"
                                        className="mail_text"
                                        placeholder="Choose Image"
                                        onChange={(e) => { setImage(e.target.files[0]) }}
                                    />

                                    <div className="text-center my-4">
                                        <button className="btn btn-danger my-4" type="submit">
                                            Update Category
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}