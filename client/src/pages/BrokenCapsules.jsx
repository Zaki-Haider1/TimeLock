import Nav from "../components/Nav";
import ProfileCard from "../components/ProfileCard";
import { useContext, useRef, useState,useEffect } from "react";
import AuthContext from "../context/AuthContext";
import './Pages.css';
import { Box, Center, Input, Image,Button,Text,SimpleGrid, Heading,Stack } from "@chakra-ui/react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function BrokenCapsules() {
  const { user } = useContext(AuthContext);
  const [capsules, setCapsules] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:8080/api/timecapsule/openedcapsules", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
    .then(res => setCapsules(res.data))
    .catch(err => console.error(err));
  }, []);


return (
 <Box
  minHeight="100vh"
  className="brokenCapsulesPage-bg"
  px={4}
  py={6}
  
>
<Center marginBottom = {"50px"}
><Heading>Your Opened Time Capsules</Heading>
</Center>
    <Stack spacing={6}>
        
      {capsules.map(capsule => (
        <Center key={capsule.id}>
          <Box p={4} bg="gray" borderRadius="md" width="100%" maxW="md">
            <Text fontWeight="bold">{capsule.name}</Text>
            <Text fontSize="sm">Opened: {capsule.scheduledTime}</Text>
            <Button  onClick={() => navigate(`/capsule/${capsule.id}/images`)} bgColor={"green"} mt={2}>View Images</Button>
          </Box>
        </Center>
      ))}
    </Stack>

    <Nav />
    <ProfileCard userName={user.fullName} />
  </Box>
);

}

