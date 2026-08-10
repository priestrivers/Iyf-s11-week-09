import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useLocalStorage from '../hooks/useLocalStorage';
import Input from '../components/shared/Input';
import Button from '../components/shared/Button';
import Card from '../components/shared/Card';

function validate(values) {
  const errors = {};
  if (!values.title.trim()) errors.title = 'Give your notice a title.';
  if (!values.body.trim()) errors.body = "Say a little about what's going on.";
  else if (values.body.trim().length < 10)
    errors.body = 'A few more words would help your neighbors.';
  return errors;
}

function CreatePost() {
  const navigate = useNavigate();
  const [localPosts, setLocalPosts] = useLocalStorage('communityhub:local-posts', []);

  const [values, setValues] = useState({ title: '', body: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate(values));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    setTouched({ title: true, body: true });

    if (Object.keys(validationErrors).length > 0) return;

    const newPost = {
      id: Date.now(),
      title: values.title.trim(),
      body: values.body.trim(),
    };

    setLocalPosts((prev) => [newPost, ...prev]);
    setValues({ title: '', body: '' });
    setTouched({});
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-xl">
      <p className="mb-2 font-mono text-xs uppercase tracking-widest text-sage">
        Add to the board
      </p>
      <h1 className="mb-6 font-display text-3xl font-bold text-ink">Post a notice</h1>

      <Card as="section" className="p-6">
        <form onSubmit={handleSubmit} noValidate>
          <Input
            name="title"
            label="Title"
            placeholder="e.g. Lost tabby cat near Elm St"
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.title ? errors.title : undefined}
            required
          />
          <Input
            as="textarea"
            name="body"
            label="Details"
            placeholder="What's happening? Where, when, who to contact…"
            value={values.body}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.body ? errors.body : undefined}
            required
            rows={5}
          />
          <Button type="submit" fullWidth>
            Pin to the board
          </Button>
        </form>

        {submitted && (
          <p role="status" className="mt-4 font-body text-sm font-semibold text-sage">
            Notice pinned! It's saved on this device.
          </p>
        )}
      </Card>

      {localPosts.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-4 font-display text-xl font-semibold text-ink">
            Your notices on this device
          </h2>
          <div className="space-y-4">
            {localPosts.map((post) => (
              <Card key={post.id} pinned className="p-5">
                <h3 className="mb-1 font-display text-lg font-semibold text-ink">
                  {post.title}
                </h3>
                <p className="font-body text-sm text-ink/75">{post.body}</p>
              </Card>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => navigate('/posts')}
        className="mt-8 font-body text-sm font-semibold text-rust hover:underline"
      >
        &larr; Back to all notices
      </button>
    </div>
  );
}

export default CreatePost;
