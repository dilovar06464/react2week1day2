import React, { useReducer } from 'react';
import { reducer } from '../components/reducer';
import { Button, TextField, Dialog, DialogActions, DialogContent, DialogTitle, IconButton } from '@mui/material';
import { UserPlus, Trash2, X } from 'lucide-react';

export default function About() {
  const [{ todo, add, open }, dispatch] = useReducer(reducer, {
    todo: [
      { id: "1", name: "Hasan" },
      { id: "2", name: "Muhammad" },
      { id: '3', name: 'Ali' },
      { id: '4', name: 'Mustafo' },
      { id: '5', name: 'Ahmad' },
       { id: '6', name: 'Dilovar' }
    ],
    add: '',
    open: false,
  });

  return (
    <div className="min-h-screen bg-[#EBF5FF] p-10 font-sans">
      <div className="max-w-4xl mx-auto">
        
        {/* Заголовок и кнопка добавить */}
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-[32px] font-bold text-[#252641]">User Management</h1>
          <Button
            variant="contained"
            startIcon={<UserPlus size={20} />}
            onClick={() => dispatch({ type: "setOpen" })}
            sx={{
              backgroundColor: '#49BBBD',
              borderRadius: '12px',
              padding: '10px 24px',
              textTransform: 'none',
              fontSize: '16px',
              fontWeight: 600,
              '&:hover': { backgroundColor: '#3ca6a8' }
            }}
          >
            Add New User
          </Button>
        </div>

        {/* Модальное окно (Диалог) */}
        <Dialog 
          open={open} 
          onClose={() => dispatch({ type: "setOpen" })}
          PaperProps={{
            style: { borderRadius: 20, padding: '10px', width: '400px' }
          }}
        >
          <DialogTitle className="flex justify-between items-center text-[#252641] font-bold">
            Add User
            <IconButton onClick={() => dispatch({ type: "setOpen" })}>
              <X size={20} />
            </IconButton>
          </DialogTitle>
          <DialogContent>
            <TextField
              autoFocus
              margin="dense"
              label="Full Name"
              type="text"
              fullWidth
              variant="outlined"
              value={add}
              onChange={(e) => dispatch({ type: "setAdd", payload: e.target.value })}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: '12px',
                  '&.Mui-focused fieldset': { borderColor: '#49BBBD' }
                }
              }}
            />
          </DialogContent>
          <DialogActions className="p-5">
            <Button 
              onClick={() => dispatch({ type: "addUser" })} 
              variant="contained"
              fullWidth
              sx={{
                backgroundColor: '#49BBBD',
                borderRadius: '10px',
                padding: '12px',
                fontWeight: 600,
                textTransform: 'none',
                '&:hover': { backgroundColor: '#3ca6a8' }
              }}
            >
              Create User
            </Button>
          </DialogActions>
        </Dialog>

        {/* Список пользователей */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {todo.length !== 0 ? (
            todo.map((el) => (
              <div 
                key={el.id} 
                className="bg-white p-6 rounded-[20px] shadow-[0_10px_30px_rgba(0,0,0,0.04)] flex justify-between items-center transition-transform hover:scale-[1.02]"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#49BBBD]/10 rounded-full flex items-center justify-center text-[#49BBBD] font-bold text-xl">
                    {el.name.charAt(0)}
                  </div>
                  <h2 className="text-[20px] font-semibold text-[#252641]">{el.name}</h2>
                </div>
                <IconButton 
                  onClick={() => dispatch({ type: "Delete", payload: el.id })}
                  sx={{ color: '#FF4D4D', '&:hover': { backgroundColor: '#FF4D4D10' } }}
                >
                  <Trash2 size={22} />
                </IconButton>
              </div>
            ))
          ) : (
            <p className="text-[#696984] text-center col-span-2 py-20">No users found.</p>
          )}
        </div>
      </div>
    </div>
  );
}