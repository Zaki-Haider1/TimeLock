import { useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { Box, Center, Image, SimpleGrid, Stack,VStack } from "@chakra-ui/react";
import AuthContext from "../context/AuthContext";
import Nav from '../components/Nav';
import ProfileCard from '../components/ProfileCard';
import "./Pages.css" ;


export default function CapsuleImagesPage() {
  const { id } = useParams(); // assuming this is capsuleId
  const [images, setImages] = useState([]);
  const {user} = useContext(AuthContext);

  useEffect(() => {
    axios.get(`http://localhost:8080/api/capsuleimage/getimages`, {
      params: { capsuleId: id },
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
    .then(res => setImages(res.data))
    .catch(err => console.error(err));
  }, [id]);

  return (
  <Box className="CapsuleImagesPage-bg" minH="100vh" p={5}>
    <Center>
      <VStack spacing={6} width="100%" maxW="md">
        {images.map((base64Image, index) => (
          <Image
            key={index}
            src={`data:image/jpeg;base64,${base64Image}`}
            alt={`Capsule Image ${index + 1}`}
            borderRadius="md"
            boxShadow="md"
            maxW="100%"         // limits image width to container
            maxH="400px"        // keeps image height reasonable
            objectFit="contain" // maintains image aspect ratio
          />
        ))}
      </VStack>
    </Center>

    <Nav />
    <ProfileCard userName={user.fullName} />
  </Box>

);
}
