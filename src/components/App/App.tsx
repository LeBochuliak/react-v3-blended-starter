import Section from "../Section/Section";
import Container from "../Container/Container";
import { Toaster } from 'react-hot-toast';
import Form from '../Form/Form'
import {getPhotos} from '../../services/photos';
import { useState } from "react";
import type { Photo } from "../../types/photo"
import PhotosGallery from "../PhotosGallery/PhotosGallery";
import Loader  from "../Loader/Loader";
import Text from "../Text/Text";
import Modal from "../Modal/Modal";

export default function App() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const handleRequest = async (value: string) => {
    try {
      setIsLoading(true);
      const data = await getPhotos(value);
      if (data.length === 0) {
        return;
      }
      setPhotos(data);
    }
    catch {
      setIsError(true);
    }   
    finally {
      setIsLoading(false);
    }
  }
  const openModal = (photo: Photo) => {
    setSelectedPhoto(photo);
    setIsModalOpen(true);
  }
  const closeModal = () => {
    setIsModalOpen(false);
  }
   return (
    <>
      <Section>
        <Toaster position="top-center" />
        <Container>
          {isLoading && <Loader />}
          {isError && <Text><p>Server request Error</p></Text>}
          <Form onSubmit={handleRequest} />
          {photos.length > 0 && <PhotosGallery photos={photos} openModal={openModal}/>}
            {selectedPhoto && isModalOpen && <Modal onClose={closeModal}><img src={selectedPhoto.src.original} alt={selectedPhoto.alt}></img></Modal>}
          
        </Container>
      </Section>
    </>
  );
}
