import Nav from "../components/Nav";
import ProfileCard from "../components/ProfileCard";
import { useContext, useRef, useState } from "react";
import AuthContext from "../context/AuthContext";
import './Pages.css';
import { Box, Center, Input, Image,Button } from "@chakra-ui/react";
import axios from "axios";

export default function CapsuleCreator() {
  const { user } = useContext(AuthContext);

  const [selectedFiles, setSelectedFiles] = useState([]);
  const [capsule, setCapsule] = useState({
    id:"",
    name : "",
    creationTime:"",
    scheduledTime:""
}
)
const handleChange = (e) => {
  setCapsule(prev => ({
    ...prev,
    //sets the value of the attribute in the object equal
    // to the value in the event, takes the name of the input 
    //to equate the input and attrubute

    [e.target.name]: e.target.value 
  }))
}



const onCreateCapsule = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post("http://localhost:8080/api/timecapsule/create", capsule, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    });

    const capsuleId = res.data; // assuming backend returns capsuleId as integer
    console.log("Capsule created with ID:", capsuleId);

    // Now upload images
    const imageUploadPromises = selectedFiles.map((file) => {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("capsuleId", capsuleId);

      return axios.post("http://localhost:8080/api/capsuleimage/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
    });

    await Promise.all(imageUploadPromises);
    alert("Capsule and images uploaded successfully!");
  } catch (err) {
    console.error(err);
    alert("Failed to create capsule or upload images.");
  }
};

  const fileInputRef = useRef(null); // 🔹 Step 1: create ref

  const handleFileButtonClick = () => {
    fileInputRef.current.click(); // 🔹 Step 2: open file window
  };

  const handleFileChange = (e) => {
    setSelectedFiles(Array.from(e.target.files)); // 🔹 Step 3: store selected files
    console.log("Selected files:", e.target.files);
  };

  return (
    <Box className="capsulePageMain-bg"  minHeight="100vh">
      <Center>
        <Input
          marginTop={"10vh"}
          maxWidth={"500px"}
          height={"70px"}
          borderRadius={"7px"}
          bgColor="white"
          placeholder="Capsule Name"
          value={capsule.name}
          onChange={handleChange}
          name = "name"
          variant="flushed"
        />
      </Center>

      <Center marginLeft={"570px"} marginTop={"0px"}>
        <button
          onClick={handleFileButtonClick} // 🔹 trigger input on click
          style={{ marginRight: "100px" }}
          className="plus-button"
        >
          <span className="plus-icon"></span>
        </button>

        <input
          type="file"
          multiple
          accept="image/*"
          ref={fileInputRef}
          style={{ display: "none" }} // 🔹 hidden input
          onChange={handleFileChange}
        />

        <Image src="/images/GreenTimeCapsule4.png" />
      </Center>

      <Center>
        <Input
        marginRight={"100px"}
        marginBottom={"80px"}
          bg={"white"}
          type="datetime-local"
          width="250px"
          value={capsule.scheduledTime}
          onChange={handleChange}
          name="scheduledTime"
        />
      </Center>
      <Center>
        <button 
        onClick={onCreateCapsule}
        className="button-53"  style={{ marginRight: "100px" }}>
          CREATE CAPSULE
        </button>
      </Center>
      <Nav />
      <ProfileCard userName={user.fullName} />
    </Box>
  );
}

