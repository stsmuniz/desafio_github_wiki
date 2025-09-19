import { useState } from 'react';
import gitLogo from '../assets/github_logo_light.png';
import Input from '../components/Input';
import ItemRepo from '../components/Itemrepo';
import Container from './styles';
import Button from '../components/Button';
import { api } from '../services/api';

export default function App() {
  const [currentRepo, setCurrentRepo] = useState('')
  const [repos, setRepos] = useState([]);

  const handleSearchRepo = async () => {
    await api.get(`/repos/${currentRepo}`)
      .catch(e => {
        alert('repositório não encontrado')
      })
      .then(({data}) => {
        if (data.id) {
          const isExist = repos.find(repo => repo.id === data.id);
          if (!isExist) {
            setRepos(prev => [...prev, data]);
            setCurrentRepo('')
          }
          return;
        }
      });    
  }

  const handleRemoveRepo = (id) => {
    setRepos(repos.filter(repo => repo.id !== id))
  }

  return (
    <Container>
      <img src={gitLogo} width={72} height={72} alt="github logo"/>
      <Input value={currentRepo} onChange={e => setCurrentRepo(e.target.value)}/>
      <Button onClick={handleSearchRepo} />
      {repos.map((repo) => <ItemRepo key={repo.id} repo={repo} removeRepo={() => handleRemoveRepo(repo.id)} />)}
    </Container>
  );
}