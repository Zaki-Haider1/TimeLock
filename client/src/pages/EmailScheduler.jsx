import Nav from "../components/Nav"
import ProfileCard from "../components/ProfileCard"
import { useContext, useState } from "react"
import AuthContext from "../context/AuthContext"
import './Pages.css'
import { Box, Center, VStack, Textarea, Input, Button } from "@chakra-ui/react"
import axios from "axios"

export default function EmailSchedular() {
  const { user } = useContext(AuthContext)

  const [emailData, setData] = useState({
    receiver: "",
    subject: "",
    body: "",
    scheduledTime: ""
  })

  const handleChange = (e) => {
    setData(prev => ({
      ...prev,
      //sets the value of the attribute in the object equal
      // to the value in the event, takes the name of the input 
      //to equate the input and attrubute

      [e.target.name]: e.target.value 
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
        console.log(emailData);
      await axios.post(
        "http://localhost:8080/api/email/schedule",
        emailData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      )
      alert("Email scheduled successfully!")
    } catch (err) {
      console.error(err)
      alert("Failed to schedule email.")
    }
  }

  return (
    <Box className="capsulePageMain-bg" height={'100vh'}>
      <form onSubmit={handleSubmit}>
        <Center>
          <VStack>
            <Input
              marginTop={'15vh'}
              borderRadius={'7px'}
              bgColor='white'
              width={'300px'}
              placeholder="To:"
              variant="flushed"
              name="receiver"
              value={emailData.receiver}
              onChange={handleChange}
            />
            <Input
              borderRadius={'7px'}
              bgColor='white'
              width={'300px'}
              placeholder="Subject:"
              variant="flushed"
              name="subject"
              value={emailData.subject}
              onChange={handleChange}
            />
            <Textarea
              bgColor="white"
              placeholder="Text"
              width="500px"
              height="300px"
              borderRadius="7px"
              name="body"
              value={emailData.body}
              onChange={handleChange}
            />
            <Input
              bg={"white"}
              type="datetime-local"
              width="250px"
              name="scheduledTime"
              value={emailData.scheduledTime}
              onChange={handleChange}
            />
            <button  type="submit" className="button-53" width="250px">
              CREATE EMAIL CAPSULE
            </button>
          </VStack>
        </Center>
      </form>

      <Nav />
      <ProfileCard userName={user.fullName} />
    </Box>
  )
}
