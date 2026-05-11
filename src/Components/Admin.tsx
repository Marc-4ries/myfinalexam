import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button, Table, Form, Card, Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Admin = () => {
  const [comments, setComments] = useState<any[]>([]);
  const [works, setWorks] = useState<any[]>([]);
  const [isLogged, setIsLogged] = useState(false);
  const [work, setWork] = useState({ title: '', link: '', id: null as string | null });
  const navigate = useNavigate();
  const API = "https://apptechfinalexam-myportfolio.onrender.com/api";
  const loadData = () => {
    axios.get(`${API}/admin/view-comments`).then(res => setComments(res.data));
    axios.get(`${API}/works`).then(res => setWorks(res.data));
  };
  useEffect(() => {
    if (prompt("Admin Login:") === "My@admin@password") {
      setIsLogged(true);
      loadData();
    } else {
      alert("Unauthorized!");
      navigate("/");
    }
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const url = work.id ? `${API}/admin/works/${work.id}` : `${API}/admin/works`;
    const method = work.id ? 'put' : 'post';
    
    await axios[method](url, { title: work.title, link: work.link });
    alert(work.id ? "Updated!" : "Added!");
    setWork({ title: '', link: '', id: null });
    loadData();
  };

  const deleteItem = async (path: string) => {
    if (window.confirm("Are you sure?")) {
      await axios.delete(`${API}${path}`);
      loadData();
    }
  };

  if (!isLogged) return null;

  return (
    <Container className="py-5" style={{ backgroundColor: '#0b0c10', minHeight: '100vh', color: '#fff' }}>
      <h2 className="text-center text-info mb-4">Admin Dashboard</h2>

      <Card className="bg-dark border-info p-3 mb-5 shadow">
        <h4 className="text-info">{work.id ? "Edit Project" : "Add New Project"}</h4>
        <Form onSubmit={handleSubmit}>
          <Form.Control className="mb-2" placeholder="Title" value={work.title} onChange={e => setWork({...work, title: e.target.value})} required />
          <Form.Control className="mb-2" placeholder="GitHub URL" value={work.link} onChange={e => setWork({...work, link: e.target.value})} required />
          <Button type="submit" variant="info">{work.id ? "Save Changes" : "Add Project"}</Button>
          {work.id && <Button variant="secondary" className="ms-2" onClick={() => setWork({title:'', link:'', id:null})}>Cancel</Button>}
        </Form>
      </Card>

      <h4 className="text-info">Projects & Messages</h4>
      <Table striped bordered hover variant="dark" className="shadow mb-4">
        <thead><tr><th>Title / Name</th><th>Actions</th></tr></thead>
        <tbody>
          {works.map(w => (
            <tr key={w._id}>
              <td>{w.title}</td>
              <td>
                <Button variant="warning" size="sm" className="me-2" onClick={() => setWork({id: w._id, title: w.title, link: w.link})}>Edit</Button>
                <Button variant="danger" size="sm" onClick={() => deleteItem(`/admin/works/${w._id}`)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      <Table striped bordered hover variant="dark" className="shadow">
        <thead><tr><th>Guest</th><th>Message</th><th>Action</th></tr></thead>
        <tbody>
          {comments.map(c => (
            <tr key={c._id}>
              <td>{c.username}<br/><small className="text-info">{c.email}</small></td>
              <td>{c.needs}</td>
              <td><Button variant="danger" size="sm" onClick={() => deleteItem(`/admin/delete/${c._id}`)}>Delete</Button></td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Button variant="outline-light" onClick={() => navigate("/")} className="mt-3">Back Home</Button>
    </Container>
  );
};

export default Admin;
