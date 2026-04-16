'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { Button, Form, Input, List, Popconfirm, message } from 'antd';
import {
  DeleteOutlined,
  EditOutlined,
  SaveOutlined,
  CloseOutlined,
} from '@ant-design/icons';
import {
  createComment,
  deleteComment,
  updateComment,
} from '@/app/actions/comments';
import type { CommentResponse } from '@/types/common';

interface Props {
  recipeId: number;
  initialComments: CommentResponse[];
  initialTotal: number;
  isAuthenticated: boolean;
  currentUserId: number | null;
}

const MAX_LEN = 1024;

export default function CommentsSection({
  recipeId,
  initialComments,
  initialTotal,
  isAuthenticated,
  currentUserId,
}: Props) {
  const [comments, setComments] = useState<CommentResponse[]>(initialComments);
  const [total, setTotal] = useState(initialTotal);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');
  const [isPending, startTransition] = useTransition();
  const [form] = Form.useForm<{ content: string }>();

  function handleSubmit(values: { content: string }) {
    const content = values.content.trim();
    if (!content) return;

    startTransition(async () => {
      const result = await createComment(recipeId, content);
      if (!result.success) {
        message.error(result.error);
        return;
      }
      setComments(prev => [result.comment, ...prev]);
      setTotal(t => t + 1);
      form.resetFields();
    });
  }

  function startEdit(c: CommentResponse) {
    setEditingId(c.id);
    setEditValue(c.content);
  }

  function cancelEdit() {
    setEditingId(null);
    setEditValue('');
  }

  function saveEdit(id: number) {
    const content = editValue.trim();
    if (!content) return;

    startTransition(async () => {
      const result = await updateComment(id, content, recipeId);
      if (!result.success) {
        message.error(result.error);
        return;
      }
      setComments(prev => prev.map(c => (c.id === id ? result.comment : c)));
      cancelEdit();
    });
  }

  function handleDelete(id: number) {
    startTransition(async () => {
      const result = await deleteComment(id, recipeId);
      if (!result.success) {
        message.error(result.error);
        return;
      }
      setComments(prev => prev.filter(c => c.id !== id));
      setTotal(t => Math.max(0, t - 1));
    });
  }

  return (
    <section className="mt-10">
      <header className="mb-4 flex items-baseline justify-between gap-3 border-b border-neutral-200 dark:border-neutral-800 pb-2">
        <h2 className="text-xl font-semibold">Comentários</h2>
        <span className="text-xs text-neutral-500">{total}</span>
      </header>

      {isAuthenticated ? (
        <Form
          form={form}
          onFinish={handleSubmit}
          layout="vertical"
          className="mb-6"
        >
          <Form.Item
            name="content"
            rules={[
              { required: true, message: 'Escreva algo.' },
              { max: MAX_LEN, message: `Máximo ${MAX_LEN} caracteres.` },
            ]}
          >
            <Input.TextArea
              rows={3}
              maxLength={MAX_LEN}
              showCount
              placeholder="Compartilhe sua opinião..."
            />
          </Form.Item>
          <Form.Item className="mb-0">
            <Button type="primary" htmlType="submit" loading={isPending}>
              Comentar
            </Button>
          </Form.Item>
        </Form>
      ) : (
        <p className="mb-6 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 px-4 py-3 text-sm text-neutral-600 dark:text-neutral-400">
          <Link
            href="/login"
            className="font-medium text-amber-600 hover:text-amber-700 dark:text-amber-400"
          >
            Entre
          </Link>{' '}
          para deixar um comentário.
        </p>
      )}

      {comments.length === 0 ? (
        <p className="py-8 text-center text-sm text-neutral-500">
          Sem comentários ainda. Seja o primeiro.
        </p>
      ) : (
        <List
          dataSource={comments}
          itemLayout="vertical"
          renderItem={c => {
            const isOwner =
              currentUserId !== null && currentUserId === c.userId;
            const isEditing = editingId === c.id;
            return (
              <List.Item
                key={c.id}
                actions={
                  isOwner && !isEditing
                    ? [
                        <Button
                          key="edit"
                          type="text"
                          size="small"
                          icon={<EditOutlined />}
                          onClick={() => startEdit(c)}
                        >
                          Editar
                        </Button>,
                        <Popconfirm
                          key="del"
                          title="Excluir este comentário?"
                          okText="Excluir"
                          cancelText="Cancelar"
                          okButtonProps={{ danger: true }}
                          onConfirm={() => handleDelete(c.id)}
                        >
                          <Button
                            type="text"
                            size="small"
                            danger
                            icon={<DeleteOutlined />}
                          >
                            Excluir
                          </Button>
                        </Popconfirm>,
                      ]
                    : isEditing
                      ? [
                          <Button
                            key="save"
                            type="primary"
                            size="small"
                            icon={<SaveOutlined />}
                            loading={isPending}
                            onClick={() => saveEdit(c.id)}
                          >
                            Salvar
                          </Button>,
                          <Button
                            key="cancel"
                            type="text"
                            size="small"
                            icon={<CloseOutlined />}
                            onClick={cancelEdit}
                          >
                            Cancelar
                          </Button>,
                        ]
                      : []
                }
              >
                <List.Item.Meta
                  title={
                    <span className="text-sm font-semibold">{c.userName}</span>
                  }
                  description={
                    <span className="text-xs text-neutral-500">
                      {formatDate(c.createdAt)}
                      {c.updatedAt !== c.createdAt && ' · editado'}
                    </span>
                  }
                />
                {isEditing ? (
                  <Input.TextArea
                    rows={3}
                    maxLength={MAX_LEN}
                    showCount
                    value={editValue}
                    onChange={e => setEditValue(e.target.value)}
                  />
                ) : (
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-neutral-800 dark:text-neutral-200">
                    {c.content}
                  </p>
                )}
              </List.Item>
            );
          }}
        />
      )}
    </section>
  );
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleString('pt-BR', {
      dateStyle: 'short',
      timeStyle: 'short',
    });
  } catch {
    return iso;
  }
}
