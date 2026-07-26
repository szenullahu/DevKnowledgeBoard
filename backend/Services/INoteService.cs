using backend.Models;

namespace backend.Services;

public interface INoteService
{
    Task<List<Note>> GetAllAsync();
    Task<Note?> GetByIdAsync(int id);
    Task<Note> CreateAsync(Note note);
    Task<bool> UpdateAsync(int id, Note updatedNote);
    Task<bool> DeleteAsync(int id);
}